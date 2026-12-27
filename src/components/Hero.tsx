import { collection } from '../content/collection'
import { epilogueCopy } from '../content/epilogue'
import { getImageUrl } from '../lib/assets'

type HeroProps = {
  onEnterTube: () => void
}

export function Hero({ onEnterTube }: HeroProps) {
  const desktopUrl = getImageUrl('bodzio/epilogue/hero-desktop.webp') ?? getImageUrl('hero.png')
  const mobileUrl = getImageUrl('bodzio/epilogue/hero-mobile.webp') ?? desktopUrl

  return (
    <section className="av-finale-hero" id="top" aria-labelledby="hero-title">
      {desktopUrl ? (
        <picture className="av-finale-hero__picture">
          {mobileUrl ? <source media="(max-width: 640px)" srcSet={mobileUrl} /> : null}
          <img
            src={desktopUrl}
            width={1600}
            height={900}
            alt="A vintage touring car on a golden Mediterranean coastal road"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      ) : (
        <div className="av-finale-hero__picture" aria-hidden="true" />
      )}
      <div className="av-finale-hero__shade" aria-hidden="true" />
      <div className="av-finale-hero__content">
        <p className="av-finale-hero__edition">{epilogueCopy.edition}</p>
        <h1 id="hero-title">
          ARS <span>VIVENDI</span>
        </h1>
        <p className="av-finale-hero__subtitle">{epilogueCopy.subtitle}</p>
        <a
          className="av-finale-action av-finale-action--light"
          href="#reel-life"
          onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
              return
            }
            event.preventDefault()
            onEnterTube()
          }}
        >
          {collection.heroCta} <span aria-hidden="true">→</span>
        </a>
        <p className="av-finale-hero__understatement">{epilogueCopy.understatement}</p>
      </div>
    </section>
  )
}
