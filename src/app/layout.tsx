import type { ReactNode } from 'react'
import './globals.css'

/**
 * Root layout.
 *
 * The applied font class replicates the compiled page's
 * `<body class="font-montrealMono …">`: the home-page chunk sets
 * no font-family of its own, so the entire live site renders in
 * montrealMono. All four recovered font variables are declared
 * globally in the @theme block (src/app/globals.css), which
 * replaces the compiled `__variable_*` classes on <html>.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className="bg-background text-foreground font-montreal-mono"
    >
      <body className="antialiased">{children}</body>
    </html>
  )
}
