import type { CSSProperties } from 'react'
import Logo from './logo'

const ACROSS = 12

/** Runs before anything is drawn: only the first page of a visit gets the screen. */
const ONCE = 'try{if(sessionStorage.seen)document.documentElement.setAttribute(`data-seen`,1);sessionStorage.seen=1}catch{}' // no quotes or brackets that HTML would change

/** Squares clear away from the lion while the page gets ready. CSS alone plays and hides it, so it can never hold the page up. */
export default function LoadingScreen() {
  return (
    <>
      <script>{ONCE}</script>
      <div className="loading" aria-hidden="true">
        <div>
          <Logo />
          {Array.from({ length: ACROSS * ACROSS }, (_, i) => (
            // the same spread every time, without looking like a pattern
            <i key={i} style={{ '--at': ((Math.imul(i + 3, 2654435761) >>> 0) / 2 ** 32).toFixed(2) } as CSSProperties} />
          ))}
        </div>
      </div>
    </>
  )
}
