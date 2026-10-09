'use client'

import RisingLinesBase from '@/components/originkit/ui/risinglines'

type RisingLinesProps = Partial<
  React.ComponentProps<typeof RisingLinesBase>
> & {
  id?: string
  ariaHidden?: boolean
  canvasId?: string
}

/**
 * RisingLines — configured to the export's inline-script
 * CONFIG (the values the lost page passed when it created
 * the #rising-lines-wrap mount). The mount sits absolutely
 * inside the hero section, behind the content column.
 *
 * The base component merges its own defaults at runtime,
 * so the caller's partial props are safe to spread over
 * the configured values.
 */
export default function RisingLines({ style, ...props }: RisingLinesProps) {
  const merged = {
    className: '',
    particles: 50,
    color: '#FFFFFF',
    riseSpeed: 25,
    opacity: 100,
    scale: 7,
    showHorizon: true,
    horizonColor: '#C1BBAE',
    horizonOpacity: 85,
    // Clear the canvas so the hero section's backdrop (homepage.jpg) shows
    // through behind the rising lines instead of being covered by black.
    background: 'transparent',
    ...props,
  } as React.ComponentProps<typeof RisingLinesBase>

  return (
    <RisingLinesBase
      {...merged}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        background: 'transparent',
        pointerEvents: 'none',
        ...style,
      }}
    />
  )
}
