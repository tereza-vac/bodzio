import { useState } from 'react'
import { nastyCards, nastyCopy } from '../content/bonus'
import { getImageUrl } from '../lib/assets'

export function NastyHub() {
  const sheetUrl = getImageUrl('bodzio/bonus/fantasy-sheet-v2.webp')
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <div className="nastyhub">
      <p className="nasty-wordmark">
        <span className="nasty-wordmark__n" aria-hidden="true">
          N
        </span>
        <span>
          Nasty<span>Hub</span>
        </span>
      </p>
      <h2 id="after-hours-title" tabIndex={-1}>
        {nastyCopy.heading}
      </h2>
      <p className="lede">{nastyCopy.subtitle}</p>

      <div className="nasty-grid">
        {nastyCards.map((card) => {
          const revealed = openId === card.id
          return (
            <article className="nasty-card" key={card.id}>
              <button
                className="nasty-card__thumb"
                type="button"
                aria-expanded={revealed}
                aria-label={card.label}
                style={
                  sheetUrl
                    ? {
                        backgroundImage: `url(${sheetUrl})`,
                        backgroundPosition: card.position,
                      }
                    : undefined
                }
                onClick={() => setOpenId(revealed ? null : card.id)}
              />
              <h3>{card.title}</h3>
              {revealed ? <p className="nasty-card__punchline">{card.punchline}</p> : null}
            </article>
          )
        })}
      </div>

      <p className="nasty-footer">{nastyCopy.footer}</p>
    </div>
  )
}
