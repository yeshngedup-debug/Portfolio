'use client'

import { useId, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Award } from '@/content'
import Modal from './modal'

/** The photos of a certificate or a prize, whole and as large as they fit. */
export default function AwardDialog({ award, onClose }: { award: Award; onClose: () => void }) {
  const [shown, setShown] = useState(0)
  const titleId = useId()
  const photo = award.photos[shown]!

  return (
    <Modal labelledBy={titleId} onClose={onClose}>
      <div className="award-stage">
        <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="760px" />
      </div>
      <div className="modal-body">
        {award.photos.length > 1 && (
          <div className="chips award-photos" role="group" aria-label="Photos">
            {award.photos.map(({ src, label }, i) => (
              <button key={src} className="chip chip-plain" type="button" aria-pressed={i === shown} onClick={() => setShown(i)}>
                {label}
              </button>
            ))}
          </div>
        )}
        <h2 id={titleId}>{award.title}</h2>
        <p>
          {award.by}, {award.year}
        </p>
        <a className="btn" href={photo.src} target="_blank" rel="noreferrer">
          Open full size
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </Modal>
  )
}
