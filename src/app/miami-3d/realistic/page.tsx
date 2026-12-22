import { redirect } from 'next/navigation';

// The Realistic view became the 3D map itself on 22 Dec 2026; old links keep working.
export default async function RealisticPage({ searchParams }: { searchParams: any }) {
  const { project } = await searchParams;
  redirect(typeof project === 'string' ? `/miami-3d?project=${encodeURIComponent(project)}` : '/miami-3d');
}
