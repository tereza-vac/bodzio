import { useEffect, useRef, useState } from 'react'
import { reelLifeCopy, reels } from '../content/reels'
import { getImageUrl, getMediaUrl } from '../lib/assets'
import { prefersReducedMotion } from '../lib/giftStorage'

type ReelLifeProps = {
  onReelAudioStart: () => void
  pauseSignal: number
}

export function ReelLife({ onReelAudioStart, pauseSignal }: ReelLifeProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const [index, setIndex] = useState(0)
  const [muted, setMuted] = useState(true)
  const [mottoVisible, setMottoVisible] = useState(false)

  const reel = reels[index]
  const posterUrl = reel?.posterFile ? getImageUrl(reel.posterFile) : null
  const videoUrl = reel?.videoFile ? getMediaUrl(reel.videoFile) : null
  const isFinale = !reel?.posterFile && !reel?.videoFile

  useEffect(() => {
    const video = videoRef.current
    if (!video) {
      return
    }
    video.pause()
  }, [pauseSignal])

  useEffect(() => {
    setMottoVisible(!videoUrl || prefersReducedMotion())
  }, [index, videoUrl])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !videoUrl) {
      return
    }

    video.muted = muted
    if (prefersReducedMotion()) {
      video.pause()
      setMottoVisible(true)
      return
    }

    void video.play().catch(() => {
      // Autoplay can be blocked; the poster remains visible.
      setMottoVisible(true)
    })
  }, [index, videoUrl, muted])

  const goTo = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= reels.length) {
      return
    }
    setIndex(nextIndex)
  }

  const toggleMute = () => {
    const nextMuted = !muted
    setMuted(nextMuted)
    if (!nextMuted) {
      onReelAudioStart()
    }
  }

  return (
    <section
      className="section section--ink reel-life"
      id="reel-life"
      aria-labelledby="reel-life-title"
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          event.preventDefault()
          goTo(index + 1)
        }
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          event.preventDefault()
          goTo(index - 1)
        }
      }}
    >
      <div className="wrap">
        <h2 id="reel-life-title" ref={headingRef} tabIndex={-1}>
          {reelLifeCopy.heading}
        </h2>
        <p className="lede">{reelLifeCopy.subtitle}</p>
        <p className="reel-life__intro">{reelLifeCopy.intro}</p>

        <div
          className="reel-player"
          tabIndex={0}
          aria-label="Reel Life player"
          onTouchStart={(event) => {
            const touch = event.changedTouches[0]
            if (touch) {
              touchStart.current = { x: touch.clientX, y: touch.clientY }
            }
          }}
          onTouchEnd={(event) => {
            const start = touchStart.current
            const touch = event.changedTouches[0]
            touchStart.current = null
            if (!start || !touch) {
              return
            }
            const dx = touch.clientX - start.x
            const dy = touch.clientY - start.y
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 55) {
              return
            }
            goTo(index + (Math.abs(dy) > Math.abs(dx) ? Math.sign(dy) : Math.sign(dx)))
          }}
        >
          <div className="reel-stage">
            {isFinale ? (
              <div className="reel-finale">
                <p className="reel-finale__mark">AV.</p>
                <h3>{reel.title}</h3>
                <p>{reel.motto}</p>
              </div>
            ) : (
              <>
                {videoUrl ? (
                  <video
                    ref={videoRef}
                    className="reel-stage__media"
                    src={videoUrl}
                    poster={posterUrl ?? undefined}
                    muted={muted}
                    playsInline
                    preload="metadata"
                    onTimeUpdate={(event) => {
                      const video = event.currentTarget
                      if (video.duration && video.duration - video.currentTime <= 1.2) {
                        setMottoVisible(true)
                      }
                    }}
                    onEnded={(event) => {
                      event.currentTarget.pause()
                      setMottoVisible(true)
                    }}
                  />
                ) : posterUrl ? (
                  <img className="reel-stage__media" src={posterUrl} alt={reel.posterAlt} />
                ) : null}
                <div className="reel-stage__copy">
                  <p className="reel-stage__index">
                    {String(index + 1).padStart(2, '0')} / {String(reels.length - 1).padStart(2, '0')}
                  </p>
                  <h3>{reel.title}</h3>
                  <p className={`reel-stage__motto${mottoVisible ? ' is-visible' : ''}`}>{reel.motto}</p>
                </div>
              </>
            )}
          </div>

          <div className="reel-controls">
            <button className="btn" type="button" onClick={() => goTo(index - 1)} disabled={index === 0}>
              Previous
            </button>
            <p className="reel-controls__count">
              {index + 1} of {reels.length}
            </p>
            <button
              className="btn"
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index === reels.length - 1}
            >
              Next
            </button>
          </div>

          {videoUrl ? (
            <button className="btn reel-mute" type="button" onClick={toggleMute} aria-pressed={!muted}>
              {muted ? 'Unmute' : 'Mute'}
            </button>
          ) : null}
        </div>

        <p className="reel-life__finale">{reelLifeCopy.finale}</p>
        <p>
          <a className="btn" href="#record">
            {reelLifeCopy.back}
          </a>
        </p>
      </div>
    </section>
  )
}
