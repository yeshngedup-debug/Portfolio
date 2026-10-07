'use client'

import { useEffect } from 'react'

/**
 * CustomCursor — the `E` component of the home-page chunk.
 *
 * Injects a fixed "View" pill into document.body and lerps
 * it toward the pointer (factor 0.12 per frame). The pill
 * only displays while the pointer sits over a
 * .custom-cursor-area (the works cards); everywhere else it
 * is display:none. Renders nothing itself.
 */
export default function CustomCursor() {
  useEffect(() => {
    const pill = document.createElement('div')
    pill.className =
      'custom-cursor fixed top-0 left-0 z-[99] h-20 w-20 rounded-full border-2 border-white bg-white/80 text-black text-xs font-bold flex items-center justify-center mix-blend-difference pointer-events-none '
    const label = document.createElement('span')
    label.textContent = 'View'
    label.className = 'cursor-text pointer-events-none'
    label.className =
      'pointer-events-none text-[10px] sm:text-xs md:text-[length:var(--text-skill)] font-semibold'
    pill.appendChild(label)
    document.body.appendChild(pill)

    const areas = document.querySelectorAll('.custom-cursor-area')
    let mouseX = 0
    let mouseY = 0
    let posX = 0
    let posY = 0

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const loop = () => {
      posX += (mouseX - posX) * 0.12
      posY += (mouseY - posY) * 0.12
      pill.style.transform = `translate3d(${posX}px, ${posY}px, 0)`
      let inside = false
      areas.forEach((area) => {
        const rect = area.getBoundingClientRect()
        if (
          mouseX >= rect.left &&
          mouseX <= rect.right &&
          mouseY >= rect.top &&
          mouseY <= rect.bottom
        ) {
          inside = true
        }
      })
      pill.style.display = inside ? 'flex' : 'none'
      requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMouseMove)
    requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.body.removeChild(pill)
    }
  }, [])

  return null
}
