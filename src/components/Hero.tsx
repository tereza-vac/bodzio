import { collection } from '../content/collection'
import { getImageUrl } from '../lib/assets'

export function Hero() {
  const heroUrl = getImageUrl('hero.png')

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      {heroUrl ? (
        <div className="hero__media">
          <img src={heroUrl} alt="" width={1920} height={1080} />
        </div>
      ) : (
        <div className="hero__fallback" aria-hidden="true" />
      )}
      <div className="hero__overlay" />
      <div className="wrap hero__content">
        <p className="hero__edition">{collection.edition}</p>
        <h1 id="hero-title">{collection.siteName}</h1>
        <p className="hero__tagline">{collection.tagline}</p>
        <div className="hero__actions">
          <a className="btn" href="#record">
            {collection.heroCta}
          </a>
        </div>
        <p className="hero__credit">{collection.credit}</p>
      </div>
    </section>
  )
}
