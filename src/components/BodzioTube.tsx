import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { tubeCopy, tubeFilms } from '../content/tube'
import { getImageUrl, getMediaUrl } from '../lib/assets'
import { BodzioRecommendations } from './BodzioRecommendations'

type BodzioTubeProps = {
  active: boolean
  pauseSignal: number
  resetSignal: number
  onPlaybackStart: () => void
  onPauseMedia: () => void
  onOpenDoomgram: () => void
}

export function BodzioTube({
  active,
  pauseSignal,
  resetSignal,
  onPlaybackStart,
  onPauseMedia,
  onOpenDoomgram,
}: BodzioTubeProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [index, setIndex] = useState(0)
  const [ended, setEnded] = useState(false)
  const [failed, setFailed] = useState(false)
  const [watched, setWatched] = useState<string[]>([])

  const film = tubeFilms[index]
  const posterUrl = film ? getImageUrl(film.posterFile) : null
  const videoUrl = film ? getMediaUrl(film.videoFile) : null
  const logoUrl = getImageUrl('bodzio/tube/bodziotube-logo.webp')
  const backdropUrl = getImageUrl('bodzio/tube/screening-room.webp')
  const isLast = index === tubeFilms.length - 1
  const allWatched = tubeFilms.every((item) => watched.includes(item.id))

  useEffect(() => {
    const video = videoRef.current
    if (!video) {
      return
    }
    video.pause()
  }, [pauseSignal, active, index])

  useEffect(() => {
    setEnded(false)
    setFailed(false)
  }, [index])

  useEffect(() => {
    if (resetSignal > 0) {
      videoRef.current?.pause()
      setIndex(0)
      setEnded(false)
      setFailed(false)
    }
  }, [resetSignal])

  const markWatched = (id: string) => {
    setWatched((current) => (current.includes(id) ? current : [...current, id]))
  }

  const revealEndCard = (video: HTMLVideoElement) => {
    if (!film || !video.duration) {
      return
    }
    if (video.ended || video.currentTime >= video.duration - 0.12) {
      setEnded(true)
      markWatched(film.id)
    }
  }

  const selectFilm = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= tubeFilms.length) {
      return
    }
    videoRef.current?.pause()
    setIndex(nextIndex)
  }

  const replay = () => {
    const video = videoRef.current
    setEnded(false)
    if (!video) {
      return
    }
    video.currentTime = 0
    void video.play().catch(() => {
      setFailed(true)
    })
  }

  if (!film) {
    return null
  }

  const screenStyle = backdropUrl
    ? ({ '--bt-backdrop': `url(${backdropUrl})` } as CSSProperties)
    : undefined

  return (
    <div className="tube bt-screen" style={screenStyle}>
      <h2 id="reel-life-title" className="tube-brand" tabIndex={-1}>
        {logoUrl ? <img src={logoUrl} alt="BodzioTube" width={472} height={88} /> : tubeCopy.heading}
      </h2>
      <p className="lede">{tubeCopy.subtitle}</p>

      <div className="tube-layout">
        <div className="tube-main">
          <div className="tube-player">
            {videoUrl && active && !failed ? (
              <video
                key={film.id}
                ref={videoRef}
                className="tube-player__media"
                src={videoUrl}
                poster={posterUrl ?? undefined}
                controls
                playsInline
                preload="metadata"
                onPlay={() => {
                  setEnded(false)
                  onPlaybackStart()
                }}
                onEnded={(event) => revealEndCard(event.currentTarget)}
                onTimeUpdate={(event) => revealEndCard(event.currentTarget)}
                onSeeked={(event) => revealEndCard(event.currentTarget)}
                onSeeking={(event) => {
                  const video = event.currentTarget
                  if (ended && video.duration && video.currentTime < video.duration - 0.2) {
                    setEnded(false)
                  }
                }}
                onError={() => {
                  setFailed(true)
                  setEnded(true)
                }}
              />
            ) : posterUrl ? (
              <img className="tube-player__media" src={posterUrl} alt={film.posterAlt} />
            ) : (
              <div className="tube-player__empty">{tubeCopy.missing}</div>
            )}

            {ended ? (
              <div className="tube-endcard" role="status">
                <p>{film.endCard}</p>
                <div className="tube-endcard__actions">
                  <button className="btn btn--solid" type="button" onClick={replay} disabled={!videoUrl || failed}>
                    {tubeCopy.replay}
                  </button>
                  {isLast ? (
                    <button className="btn" type="button" onClick={() => selectFilm(0)}>
                      {tubeCopy.returnToStart}
                    </button>
                  ) : (
                    <button className="btn" type="button" onClick={() => selectFilm(index + 1)}>
                      {tubeCopy.next}
                    </button>
                  )}
                </div>
              </div>
            ) : null}
          </div>

          <div className="tube-now">
            <p className="tube-now__character">{film.character}</p>
            <h3>{film.title}</h3>
            <p className="tube-now__duration">{film.duration}</p>
          </div>

          {failed ? (
            <div className="tube-fallback">
              <p>{tubeCopy.missing}</p>
              <button className="btn" type="button" onClick={() => setEnded(true)}>
                {tubeCopy.readEndCard}
              </button>
            </div>
          ) : null}

          {ended ? (
            <div className="tube-endcard tube-endcard--below">
              <p>{film.endCard}</p>
            </div>
          ) : null}
        </div>

        <ol className="tube-playlist">
          {tubeFilms.map((item, itemIndex) => {
            const itemPoster = getImageUrl(item.posterFile)
            const isWatched = watched.includes(item.id)
            return (
              <li key={item.id}>
                <button
                  className="tube-playlist__item"
                  type="button"
                  aria-current={itemIndex === index ? 'true' : undefined}
                  onClick={() => selectFilm(itemIndex)}
                >
                  <span className="tube-playlist__thumb">
                    {itemPoster ? (
                      <img
                        src={itemPoster}
                        alt=""
                        width={320}
                        height={180}
                        loading={itemIndex === index ? 'eager' : 'lazy'}
                      />
                    ) : (
                      <span className="tube-playlist__missing" />
                    )}
                    <span className="tube-playlist__time">{item.duration}</span>
                  </span>
                  <span>
                    <span className="tube-playlist__character">
                      {item.character}
                      {isWatched ? <span className="tube-playlist__watched"> Watched</span> : null}
                    </span>
                    <span className="tube-playlist__title">{item.title}</span>
                    <span className="tube-playlist__duration">{item.duration}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      {allWatched ? <p className="tube-note">{tubeCopy.watchedNote}</p> : null}

      <BodzioRecommendations onExternalNavigate={onPauseMedia} />

      <p className="shell-next">
        <a
          href="#doomgram"
          onClick={(event) => {
            event.preventDefault()
            onOpenDoomgram()
          }}
        >
          {tubeCopy.nextTab}
        </a>
      </p>
    </div>
  )
}
