'use client';
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main className="min-h-[60vh] bg-[#F0FDF4] px-6 py-20 text-primary"><h1 className="text-3xl font-bold">Articles are temporarily unavailable</h1><p className="my-5">Please try loading the blog again.</p><button onClick={reset} className="rounded bg-primary px-5 py-3 text-white">Try again</button><a href="/" className="ml-5 underline">Return home</a></main>;
}
