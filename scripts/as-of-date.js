// Runs the build or the server as if it were another day, to see what a new year does to the pages:
// AS_OF=2028-01-02 NODE_OPTIONS="--require ./scripts/as-of-date.js" npm run build   (then the same with: npx next start -p 3111)
const R = Date, off = process.env.AS_OF ? R.parse(process.env.AS_OF + 'T15:00:00Z') - R.now() : 0;
if (off) global.Date = new Proxy(R, {
  construct: (t, a, n) => (a.length ? Reflect.construct(t, a, n === global.Date ? t : n) : new R(R.now() + off)),
  apply: () => new R(R.now() + off).toString(),
  get: (t, k) => (k === 'now' ? () => R.now() + off : Reflect.get(t, k)),
});
