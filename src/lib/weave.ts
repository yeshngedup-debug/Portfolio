export const BAND = 17 // the height of a woven band, in stitches
export const REPEAT = 20 // and after how many it starts again

/**
 * The squares of a woven band: diamonds in a row, as on Bhutanese cloth. The SHA-256 of a text fills
 * them, so every text has its own. 1 is a full stitch, 0.5 a thin one.
 */
export async function weave(text: string) {
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))
  const bit = (n: number) => (hash[n >> 3]! >> (n & 7)) & 1
  return Array.from({ length: BAND }, (_, row) =>
    Array.from({ length: REPEAT }, (_, column) => {
      // the same to the left and right, and above and below
      const x = Math.abs(column - REPEAT / 2 + 0.5) - 0.5
      const y = Math.abs(row - (BAND - 1) / 2)
      const ring = x + y
      if (ring === 8 || ring === 9) return 1
      if (ring > 9) return ring > 11 && bit(128 + x * 8 + y) ? 0.5 : 0
      return bit(x * 8 + y) ? (ring > 4 ? 0.5 : 1) : 0
    }),
  )
}
