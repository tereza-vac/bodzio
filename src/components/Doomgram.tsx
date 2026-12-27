import { useState } from 'react'
import { doomgramCopy, doomgramPosts } from '../content/doomgram'
import { getImageUrl } from '../lib/assets'
import { DoomgramIcon } from './DoomgramIcon'

type DoomgramProps = {
  onOpenRecord: () => void
}

export function Doomgram({ onOpenRecord }: DoomgramProps) {
  const heroUrl = getImageUrl('bodzio/doomgram-hero.webp')
  const [admitted, setAdmitted] = useState<string[]>([])

  const toggleAdmitted = (id: string) => {
    setAdmitted((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  return (
    <div className="doomgram">
      <span id="lexagram" className="visually-hidden">
        Doomgram
      </span>
      <div className="doomgram-hero">
        {heroUrl ? (
          <img
            src={heroUrl}
            alt="A phone held close to the camera, with Bogdan out of focus behind it."
            width={900}
            height={1200}
          />
        ) : null}
        <div>
          <DoomgramIcon className="doomgram-mark" />
          <h2 id="doomgram-title" tabIndex={-1}>
            {doomgramCopy.heading}
          </h2>
          <p className="doomgram-motto">{doomgramCopy.motto}</p>
          <p className="lede">{doomgramCopy.intro}</p>
        </div>
      </div>

      <div className="doomgram-feed">
        {doomgramPosts.map((post) => {
          const imageUrl = getImageUrl(post.file)
          const isAdmitted = admitted.includes(post.id)
          return (
            <article className="doomgram-card" key={post.id}>
              <p className="doomgram-card__handle">{doomgramCopy.handle}</p>
              {imageUrl ? (
                <img src={imageUrl} alt={post.alt} width={720} height={1280} loading="lazy" />
              ) : (
                <div className="doomgram-card__missing" />
              )}
              <p className="doomgram-card__caption">{post.caption}</p>
              <button
                className="btn doomgram-card__admit"
                type="button"
                aria-pressed={isAdmitted}
                onClick={() => toggleAdmitted(post.id)}
              >
                {isAdmitted ? doomgramCopy.admitted : doomgramCopy.admissible}
              </button>
            </article>
          )
        })}
      </div>

      <div className="doomgram-end">
        <h3>{doomgramCopy.ending}</h3>
        <p>{doomgramCopy.endingNote}</p>
        <p className="shell-next">
          <a
            href="#slopify"
            onClick={(event) => {
              event.preventDefault()
              onOpenRecord()
            }}
          >
            {doomgramCopy.nextTab}
          </a>
        </p>
      </div>
    </div>
  )
}
