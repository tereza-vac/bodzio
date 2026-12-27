import { useEffect, useRef } from 'react'
import { collection } from '../content/collection'
import { epilogueCopy } from '../content/epilogue'
import { getImageUrl, getMediaUrl } from '../lib/assets'

type RoadProps = {
  onCinemaStart: () => void
  pauseSignal: number
}

export function Road({ onCinemaStart, pauseSignal }: RoadProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const panoramaUrl = getImageUrl('bodzio/epilogue/road-panorama.webp') ?? getImageUrl(collection.road.posterFile)
  const arrivalUrl = getImageUrl('bodzio/epilogue/road-arrival.webp')
  const videoUrl = getMediaUrl(collection.road.videoFile)

  useEffect(() => {
    if (pauseSignal > 0) {
      videoRef.current?.pause()
    }
  }, [pauseSignal])

  return (
    <section className="av-finale-road" id="road" aria-labelledby="road-title">
      <h2 className="av-finale-section-title" id="road-title">
        {collection.road.heading}
      </h2>
      <figure className="av-finale-road__scene">
        {videoUrl ? (
          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            poster={panoramaUrl ?? undefined}
            onPlay={onCinemaStart}
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : panoramaUrl ? (
          <img
            src={panoramaUrl}
            alt={collection.road.posterAlt}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
          />
        ) : null}
        <figcaption className={videoUrl ? 'av-finale-road__motto av-finale-road__motto--below' : 'av-finale-road__motto'}>
          <span lang="la">{epilogueCopy.roadMotto}</span>
          <span className="av-finale-road__translation">{epilogueCopy.roadTranslation}</span>
        </figcaption>
      </figure>
      <div className="av-finale-road__arrival">
        {arrivalUrl ? (
          <img
            src={arrivalUrl}
            alt="A traveler follows a snowy path toward a warm light in the valley at twilight"
            width={960}
            height={540}
            loading="lazy"
            decoding="async"
          />
        ) : null}
        <div className="av-finale-road__arrival-copy">
          <blockquote>
            <p lang="la">{epilogueCopy.timeMotto}</p>
            <p className="av-finale-road__translation">{epilogueCopy.timeTranslation}</p>
            <cite>{epilogueCopy.timeAttribution}</cite>
          </blockquote>
          <p className="av-finale-road__aside">{epilogueCopy.roadAside}</p>
          <a className="av-finale-text-link" href="#fine-print">
            Read the fine print <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
