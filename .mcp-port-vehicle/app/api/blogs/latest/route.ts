import { NextResponse } from 'next/server';
import { getAllBlogPosts } from '@/lib/blogs';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export async function GET() {
  try {
    const posts = (await getAllBlogPosts()).slice(0, 3).map(({ sections, content, ...post }) => post);
    return NextResponse.json(posts, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ error: 'Articles are temporarily unavailable.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
