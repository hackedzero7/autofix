import Link from "next/link"

import BlogCard from "@/components/blog-card"
import type { BlogSummary } from "@/lib/blog-types"

const pageHref = (page: number) => (page === 1 ? "/blog" : `/blog?page=${page}`)
const linkStyle =
  "rounded-xl border border-primary/50 bg-primary/10 px-5 py-3 font-semibold text-red-400 transition-colors hover:bg-primary hover:text-primary-foreground"

export default function BlogList({ posts, page, pageCount }: { posts: BlogSummary[]; page: number; pageCount: number }) {
  return (
    <>
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}

      {pageCount > 1 && (
        <nav aria-label="Blog pages" className="col-span-full flex flex-wrap items-center justify-center gap-4 pt-4">
          {page > 1 && <Link href={pageHref(page - 1)} rel="prev" prefetch={false} className={linkStyle}>Previous</Link>}
          <span className="text-sm text-zinc-300">Page {page} of {pageCount}</span>
          {page < pageCount && <Link href={pageHref(page + 1)} rel="next" prefetch={false} className={linkStyle}>Next</Link>}
        </nav>
      )}
    </>
  )
}
