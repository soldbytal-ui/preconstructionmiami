import { NextRequest } from 'next/server';
import { rateLimit, clientIp } from '@/lib/rate-limit';
import { TOOLS, runTool, systemPrompt } from '@/lib/chat-knowledge';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages';
// Override with ANTHROPIC_MODEL in Vercel if this model is ever retired.
const ANTHROPIC_MODEL = process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5';

export async function POST(req: NextRequest) {
  if (!ANTHROPIC_API_KEY) {
    return new Response(
      JSON.stringify({ error: 'Chat is not configured. Please add ANTHROPIC_API_KEY to environment variables.' }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // Server-side limits: the browser's own counter can be bypassed.
  const ip = clientIp(req);
  if (!rateLimit(`chat:${ip}`, 30, 60 * 60_000) || !rateLimit(`chat-burst:${ip}`, 6, 60_000)) {
    return new Response(
      JSON.stringify({ error: 'Message limit reached. Please submit your info for personalized help from a licensed agent.' }),
      { status: 429, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const body = await req.json().catch(() => null);
  const raw = body?.messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 41) {
    return new Response(JSON.stringify({ error: 'Invalid request' }), { status: 400 });
  }
  const messages = raw
    .filter((m: any) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m: any) => ({ role: m.role as 'user' | 'assistant', content: m.content.slice(0, 4000) }));
  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    return new Response(JSON.stringify({ error: 'Invalid request' }), { status: 400 });
  }

  if (messages.filter((m) => m.role === 'user').length > 20) {
    return new Response(
      JSON.stringify({ error: 'Message limit reached. Please submit your info for personalized help from a licensed agent.' }),
      { status: 429, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // Where the visitor is, so "this building" means something. Kept out of the system prompt so that stays cached.
  const page = typeof body?.page === 'string' && /^\/[\w\-/]{0,120}$/.test(body.page) ? body.page : null;
  const talk: any[] = messages.map((m, i) => (page && i === messages.length - 1 ? { ...m, content: `${m.content}\n\n(The visitor is on the page ${page})` } : m));

  let system: string;
  try {
    system = await systemPrompt(new Date().toISOString().slice(0, 10));
  } catch (e) {
    console.error('Chat knowledge unavailable:', e);
    return new Response(JSON.stringify({ error: BUSY }), { status: 503, headers: { 'Content-Type': 'application/json' } });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (o: unknown) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(o)}\n\n`));
      let said = false;
      try {
        for (let round = 0; round <= MAX_LOOKUPS; round++) {
          let gap = said;
          const turn = await ask(system, talk, round === MAX_LOOKUPS, (text) => {
            send({ text: gap ? `\n\n${text}` : text });
            gap = false; said = true;
          });
          if (turn.stop !== 'tool_use') {
            if (!said) console.error('Chat gave no words, stop reason:', turn.stop);
            break;
          }
          send({ status: 'Looking it up…' });
          // The model's own blocks go back unchanged, then the answers to its lookups
          talk.push({ role: 'assistant', content: turn.blocks });
          talk.push({ role: 'user', content: await Promise.all(turn.blocks.filter((b) => b.type === 'tool_use').map(async (b) => {
            try { return { type: 'tool_result', tool_use_id: b.id, content: await runTool(b.name, b.input) }; }
            catch (e) { console.error('Chat lookup failed:', b.name, e); return { type: 'tool_result', tool_use_id: b.id, is_error: true, content: 'This lookup is not working right now.' }; }
          })) });
        }
      } catch (e) {
        console.error('Chat error:', e);
      }
      // Never leave the visitor with an empty bubble
      if (!said) send({ text: BUSY });
      controller.enqueue(encoder.encode('data: [DONE]\n\n'));
      controller.close();
    },
  });

  return new Response(stream, { headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' } });
}

const MAX_LOOKUPS = 5;
const BUSY = 'I could not answer that just now. You can search every project on [All new condos](/new-condos), or ask [a local licensed agent](#agent).';

/** One turn of the model: passes its words on as they arrive and returns its blocks and why it stopped. */
async function ask(system: string, messages: any[], last: boolean, onText: (t: string) => void): Promise<{ stop: string | null; blocks: any[] }> {
  const res = await fetch(ANTHROPIC_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': ANTHROPIC_API_KEY!, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({
      model: ANTHROPIC_MODEL,
      // The model thinks before it answers and that counts here: with 1,024 it could run out before the first word
      max_tokens: 8000,
      output_config: { effort: 'low' },
      system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],
      tools: TOOLS,
      ...(last && { tool_choice: { type: 'none' } }),
      messages,
      stream: true,
    }),
  });
  if (!res.ok || !res.body) throw new Error(`Anthropic API ${res.status}: ${(await res.text()).slice(0, 500)}`);
  const reader = res.body.getReader(), decoder = new TextDecoder(), blocks: any[] = [];
  let buffer = '', stop: string | null = null;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';
    for (const l of lines) {
      if (!l.startsWith('data: ')) continue;
      const e = JSON.parse(l.slice(6));
      if (e.type === 'error') throw new Error(`Anthropic stream: ${JSON.stringify(e.error)}`);
      if (e.type === 'content_block_start') blocks[e.index] = { ...e.content_block, ...(e.content_block.type === 'tool_use' && { json: '' }) };
      if (e.type === 'content_block_delta') {
        const b = blocks[e.index], d = e.delta;
        if (d.type === 'text_delta') { b.text += d.text; onText(d.text); }
        else if (d.type === 'input_json_delta') b.json += d.partial_json;
        else if (d.type === 'thinking_delta') b.thinking += d.thinking;
        else if (d.type === 'signature_delta') b.signature = (b.signature || '') + d.signature;
      }
      if (e.type === 'message_delta') stop = e.delta?.stop_reason ?? stop;
    }
  }
  return { stop, blocks: blocks.filter((b) => b && !(b.type === 'text' && !b.text)).map(({ json, ...b }) => (b.type === 'tool_use' ? { ...b, input: json ? JSON.parse(json) : {} } : b)) };
}
