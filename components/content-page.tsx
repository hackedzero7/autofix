import type { ReactNode } from "react"
import type { Metadata } from "next"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { siteName, siteUrl, socialImage } from "@/lib/blog-seo"

export function contentPageMetadata(title: string, description: string, path: string): Metadata {
  const url = `${siteUrl}${path}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${siteName}`,
      description,
      url,
      siteName,
      locale: "en_AE",
      type: "website",
      images: [{ url: socialImage, alt: siteName }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${siteName}`, description, images: [socialImage] },
  }
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export function ContactDetails() {
  return (
    <ul>
      <li>
        Email: <a href="mailto:shoebmalik742@gmail.com">shoebmalik742@gmail.com</a>
      </li>
      <li>
        Phone: <a href="tel:+971567304650">+971 56 730 4650</a>
      </li>
      <li>Service area: Abu Dhabi, United Arab Emirates</li>
    </ul>
  )
}

export default function ContentPage({
  title,
  intro,
  effectiveDate,
  children,
}: {
  title: string
  intro: string
  effectiveDate?: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-3xl px-4 pb-20 pt-16 sm:px-6">
        <h1 className="font-serif text-4xl font-bold text-white sm:text-5xl">{title}</h1>
        {effectiveDate && <p className="mt-4 text-sm text-zinc-400">Effective date: {effectiveDate}</p>}
        <p className="mt-6 text-lg leading-relaxed text-zinc-300">{intro}</p>
        <article className="mt-10 leading-relaxed text-zinc-300 [&_a]:break-words [&_a]:text-red-400 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-red-300 [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white [&_li]:mt-2 [&_p]:mt-4 [&_strong]:text-white [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </article>
      </main>
      <Footer />
    </div>
  )
}
