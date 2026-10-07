import type { ReactNode } from 'react'
import { preload } from 'react-dom'
import '../globals.css'

/**
 * Second root layout: the app has no `src/app/layout.tsx` above the route
 * groups, so each group owns its own (Next 16: "any layout without a
 * layout.js above it is a root layout"). Crossing between root layouts is
 * a full page load — right for a separate auth surface, and it leaves the
 * fidelity-gated `(site)` tree untouched.
 *
 * The `__variable_*` / `font-Inter` classes mirror `(site)/layout.tsx` so
 * the generated sheet resolves the same font variables here, and the
 * preloads keep the Bebas/Inter faces warm: the typography block's faces
 * ship without `font-display: swap`, so an unloaded face blocks first paint.
 */
export default function LoginRootLayout({ children }: { children: ReactNode }) {
  preload('/fonts/Inter-Regular.ttf', { as: 'font', type: 'font/ttf', crossOrigin: '' })
  preload('/fonts/inter-variable.woff2', { as: 'font', type: 'font/woff2', crossOrigin: '' })
  preload('/fonts/BebasNeue-Regular.ttf', { as: 'font', type: 'font/ttf', crossOrigin: '' })
  preload('/fonts/ArchitectsDaughter-Regular.ttf', { as: 'font', type: 'font/ttf', crossOrigin: '' })
  return (
    <html lang="en" className="__variable_fb8f2c __variable_f910ec">
      <body
        className={`
          font-Inter     
          __variable_a8863e
          __variable_c4ef81
          __variable_f367f3
          antialiased
        `}
      >
        {children}
      </body>
    </html>
  )
}
