import { useEffect, useRef } from 'react'
import { collection } from '../content/collection'
import { useReveal } from '../hooks/useReveal'
import { getImageUrl, getMediaUrl } from '../lib/assets'

type RoadProps = {
  onCinemaStart: () => void
  pauseSignal: number
}

export function Road({ onCinemaStart, pauseSignal }: RoadProps) {
  const revealRef = useReveal<HTMLElement>()
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const posterUrl = getImageUrl(collection.road.posterFile)
  const videoUrl = getMediaUrl(collection.road.videoFile)

  useEffect(() => {
    if (pauseSignal > 0) {
      videoRef.current?.pause()
    }
  }, [pauseSignal])

  return (
    <section className="section section--deep reveal" id="road" ref={revealRef} aria-labelledby="road-title">
      <div className="wrap">
        <h2 id="road-title">{collection.road.heading}</h2>
        <div className="road__stage">
          {videoUrl ? (
            <div className="road__media">
              <video
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                poster={posterUrl ?? undefined}
                onPlay={onCinemaStart}
              >
                <source src={videoUrl} type="video/mp4" />
              </video>
            </div>
          ) : posterUrl ? (
            <div className="road__media road__drift">
              <img src={posterUrl} alt={collection.road.posterAlt} width={1920} height={1080} loading="lazy" />
            </div>
          ) : (
            <div className="road__media" />
          )}
        </div>
        <div className="road__copy">
          <p className="road__motto">{collection.road.motto}</p>
          <p className="road__translation">{collection.road.translation}</p>
          <p className="epigraph">
            “{collection.road.epigraph}” — {collection.road.epigraphSource}
            <br />
            “{collection.road.epigraphTranslation}”
          </p>
        </div>
      </div>
    </section>
  )
}
