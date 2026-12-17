'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

type Props = { labelledBy: string; onClose: () => void; children: ReactNode; className?: string }

/** A native modal dialog: the browser traps focus, handles Escape and returns focus when it closes. */
export default function Modal({ labelledBy, onClose, children, className = '' }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const pressedOutside = useRef(false)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onPointerDown={(event) => {
        // the backdrop counts as the dialog itself, but lies outside its box
        const box = event.currentTarget.getBoundingClientRect()
        const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom
        pressedOutside.current = event.target === event.currentTarget && !inside
      }}
      onClick={(event) => {
        // a drag that starts inside, such as selecting text, must not close it
        if (pressedOutside.current && event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      <button className="modal-close" type="button" aria-label="Close" onClick={() => ref.current?.close()}>
        <X size={18} aria-hidden="true" />
      </button>
      {children}
    </dialog>
  )
}
