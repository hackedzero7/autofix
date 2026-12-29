"use client"

import { usePathname } from "next/navigation"

// React hoists async scripts into <head>. The staff CRM is excluded so no
// third-party ad code runs beside customer data and admin sessions.
export default function AdSense() {
  const pathname = usePathname()
  if (pathname === "/crm" || pathname?.startsWith("/crm/")) return null

  return (
    <script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1149994967478980"
      crossOrigin="anonymous"
    />
  )
}
