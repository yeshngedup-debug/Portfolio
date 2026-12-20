import Image from 'next/image'
import type { CSSProperties } from 'react'
import type { Project } from '@/content'

type Props = { walk: NonNullable<Project['walk']>; sizes: string; priority?: boolean }

/** Real screens of a site, one under the other. Pointing at the card scrolls through them; on a phone, scrolling the page does. */
export default function SitePreview({ walk, sizes, priority = false }: Props) {
  return (
    <span className="walk" style={{ '--long': walk.height / walk.width } as CSSProperties}>
      <Image src={walk.src} alt="" width={walk.width} height={walk.height} sizes={sizes} priority={priority} />
    </span>
  )
}
