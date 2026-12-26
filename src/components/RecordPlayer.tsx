import { useEffect, useMemo, useState } from 'react'
import { collection } from '../content/collection'
import { useReveal } from '../hooks/useReveal'
import { useAudioPlayer } from '../hooks/useAudioPlayer'
import { getImageUrl, getMediaUrl, hasLyricsFile, loadLyrics } from '../lib/assets'
import { formatTime } from '../lib/format'

type RecordPlayerProps = {
  onPlaybackStart: () => void
  pauseSignal: number
}

export function RecordPlayer({ onPlaybackStart, pauseSignal }: RecordPlayerProps) {
  const revealRef = useReveal<HTMLElement>()
  const [lyricsOpen, setLyricsOpen] = useState(false)
  const [lyrics, setLyrics] = useState<string | null>(null)
  const coverUrl = getImageUrl(collection.record.coverFile)

  const tracks = useMemo(
    () =>
      collection.record.tracks.map((track) => ({
        id: track.id,
        title: track.title,
        src: getMediaUrl(track.mediaFile),
        lyricsFile: track.lyricsFile,
        subtitle: track.subtitle,
        mediaFile: track.mediaFile,
      })),
    [],
  )

  const player = useAudioPlayer(tracks)
  const active = tracks[player.index]
  const lyricsAvailable = Boolean(active && hasLyricsFile(active.lyricsFile))

  useEffect(() => {
    let cancelled = false
    setLyrics(null)
    setLyricsOpen(false)

    if (!active || !hasLyricsFile(active.lyricsFile)) {
      return
    }

    void loadLyrics(active.lyricsFile).then((text) => {
      if (!cancelled) {
        setLyrics(text)
      }
    })

    return () => {
      cancelled = true
    }
  }, [active])

  const pausePlayback = player.pause

  useEffect(() => {
    if (pauseSignal > 0) {
      pausePlayback()
    }
  }, [pauseSignal, pausePlayback])

  const playSelected = (index: number) => {
    const track = tracks[index]
    if (!track?.src) {
      return
    }
    onPlaybackStart()
    player.selectTrack(index)
    setLyricsOpen(false)
  }

  return (
    <section className="section section--paper reveal" id="record" ref={revealRef} aria-labelledby="record-title">
      <div className="wrap">
        <h2 id="record-title">{collection.record.heading}</h2>
        <p className="lede">{collection.record.intro}</p>
        <div className="record-layout">
          <div className={coverUrl ? 'cover' : 'cover cover--empty'}>
            {coverUrl ? (
              <img src={coverUrl} alt={collection.record.coverAlt} width={800} height={800} loading="lazy" />
            ) : (
              <p>The Bodzio Collection</p>
            )}
          </div>
          <div className="player">
            <ul className="tracklist">
              {tracks.map((track, index) => {
                const available = Boolean(track.src)
                return (
                  <li key={track.id}>
                    <button
                      className="track"
                      type="button"
                      aria-current={player.index === index ? 'true' : undefined}
                      disabled={!available}
                      onClick={() => playSelected(index)}
                    >
                      <span className="track__index">{String(index + 1).padStart(2, '0')}</span>
                      <span>
                        <span className="track__title">{track.title}</span>
                        <span className="track__meta">
                          {available ? track.subtitle : 'Recording forthcoming'}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="transport">
              <button className="icon-btn" type="button" onClick={player.previous} disabled={!player.playable} aria-label="Previous track">
                Prev
              </button>
              <button
                className="icon-btn"
                type="button"
                onClick={() => {
                  onPlaybackStart()
                  player.toggle()
                }}
                disabled={!player.playable}
                aria-label={player.status === 'playing' ? 'Pause' : 'Play'}
              >
                {player.status === 'playing' ? 'Pause' : 'Play'}
              </button>
              <button className="icon-btn" type="button" onClick={player.next} disabled={!player.playable} aria-label="Next track">
                Next
              </button>
              <button
                className="icon-btn"
                type="button"
                onClick={player.toggleRepeat}
                aria-pressed={player.repeat}
                aria-label="Repeat current track"
                title="Just one more turn."
              >
                Repeat
              </button>
            </div>

            <div className="seek">
              <label className="visually-hidden" htmlFor="seek">
                Seek
              </label>
              <input
                id="seek"
                type="range"
                min={0}
                max={player.hasMetadata ? player.duration : 0}
                step={0.1}
                value={player.hasMetadata ? player.currentTime : 0}
                disabled={!player.hasMetadata}
                onChange={(event) => player.seek(Number(event.target.value))}
              />
              <div className="times">
                <span>{formatTime(player.currentTime)}</span>
                <span>{player.hasMetadata ? formatTime(player.duration) : '—:—'}</span>
              </div>
            </div>

            <div className="volume">
              <button className="icon-btn" type="button" onClick={player.toggleMute} aria-pressed={player.muted} aria-label={player.muted ? 'Unmute' : 'Mute'}>
                {player.muted ? 'Unmute' : 'Mute'}
              </button>
              <label className="visually-hidden" htmlFor="volume">
                Volume
              </label>
              <input
                id="volume"
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={player.muted ? 0 : player.volume}
                onChange={(event) => player.changeVolume(Number(event.target.value))}
              />
            </div>

            <p className="player__status" aria-live="polite">
              {player.error
                ? player.error
                : player.playable
                  ? `${active?.title ?? 'Track'} · ${player.status === 'playing' ? 'Playing' : 'Ready'}`
                  : 'Recording forthcoming'}
            </p>

            <div className="player__links">
              {active?.src ? (
                <a href={active.src} download={active.mediaFile}>
                  Download this recording
                </a>
              ) : null}
              {lyricsAvailable && lyrics ? (
                <button className="lyrics-toggle btn" type="button" onClick={() => setLyricsOpen((value) => !value)}>
                  {lyricsOpen ? 'Hide lyrics' : 'Show lyrics'}
                </button>
              ) : null}
            </div>

            {lyrics && lyricsOpen ? <div className="lyrics">{lyrics}</div> : null}
          </div>
        </div>
      </div>
    </section>
  )
}
