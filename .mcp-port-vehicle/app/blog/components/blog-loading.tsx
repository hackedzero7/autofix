import { BlogHeader } from './blog-header';
import { BlogFooter } from './blog-footer';
export function BlogLoading({ detail = false }: { detail?: boolean }) {
  return <div className="min-h-screen bg-[#F0FDF4]"><BlogHeader /><main role="status" aria-busy="true" className="mx-auto max-w-7xl space-y-8 px-4 py-16"><span className="sr-only">Loading articles...</span><div aria-hidden="true" className="h-12 w-3/4 rounded-xl bg-emerald-900/10 animate-pulse motion-reduce:animate-none" /><div aria-hidden="true" className={detail ? 'space-y-6 max-w-4xl mx-auto' : 'grid gap-8 md:grid-cols-2 lg:grid-cols-3'}>{Array.from({ length: detail ? 4 : 6 }, (_, i) => <div key={i} className="space-y-5 rounded-2xl bg-white p-8 border border-emerald-900/10">{[24, 48, 64, 32].map((height, j) => <div key={j} style={{ height }} className="rounded bg-emerald-900/10 animate-pulse motion-reduce:animate-none" />)}</div>)}</div></main><BlogFooter /></div>;
}
