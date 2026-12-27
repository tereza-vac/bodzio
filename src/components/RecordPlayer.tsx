import { useEffect, useMemo, useState } from 'react'
import { collection } from '../content/collection'
import { useReveal } from '../hooks/useReveal'
import { useAudioPlayer } from '../hooks/useAudioPlayer'
import { getImageUrl, getMediaUrl, hasLyricsFile, loadLyrics } from '../lib/assets'
import { formatTime } from '../lib/format'
import { SlopifyIcon } from './SlopifyIcon'

type RecordPlayerProps = {
  onPlaybackStart: () => void
  pauseSignal: number
  embedded?: boolean
}

export function RecordPlayer({ onPlaybackStart, pauseSignal, embedded = false }: RecordPlayerProps) {
  const revealRef = useReveal<HTMLElement>()
  const [lyricsOpen, setLyricsOpen] = useState(false)
  const [lyrics, setLyrics] = useState<string | null>(null)
  const [durations, setDurations] = useState<Record<string, number>>({})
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
  const playing = player.status === 'playing'

  useEffect(() => {
    let cancelled = false
    const probes = tracks.flatMap((track) => {
      if (!track.src) {
        return []
      }
      const audio = new Audio()
      audio.preload = 'metadata'
      const onLoaded = () => {
        if (!cancelled && Number.isFinite(audio.duration)) {
          setDurations((current) => ({ ...current, [track.id]: audio.duration }))
        }
      }
      audio.addEventListener('loadedmetadata', onLoaded)
      audio.src = track.src
      return [{ audio, onLoaded }]
    })

    return () => {
      cancelled = true
      probes.forEach(({ audio, onLoaded }) => {
        audio.removeEventListener('loadedmetadata', onLoaded)
        audio.removeAttribute('src')
      })
    }
  }, [tracks])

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
    if (player.index === index) {
      player.toggle()
      return
    }
    player.selectTrack(index)
    setLyricsOpen(false)
  }

  const togglePlayback = () => {
    onPlaybackStart()
    player.toggle()
  }

  const trackDuration = (id: string, index: number) => {
    if (index === player.index && player.hasMetadata) {
      return formatTime(player.duration)
    }
    const value = durations[id]
    return value ? formatTime(value) : '—:—'
  }

  return (
    <section
      className={embedded ? 'record-panel slopify' : 'section section--paper reveal'}
      id="record"
      ref={embedded ? undefined : revealRef}
      aria-labelledby="record-title"
    >
      <div className={embedded ? 'slopify__shell' : 'wrap'}>
        {embedded ? (
          <aside className="slopify__sidebar" aria-label="Slopify library">
            <div className="slopify__brand">
              <SlopifyIcon className="slopify__logo" />
              <h2 id="record-title" tabIndex={-1}>
                {collection.record.heading}
              </h2>
            </div>
            <p className="slopify__library-label">Your Library</p>
            <div className="slopify__library-item is-active">
              {coverUrl ? <img src={coverUrl} alt="" width={48} height={48} /> : <span className="slopify__library-fallback" />}
              <span>
                <span className="slopify__library-title">{collection.record.album}</span>
                <span className="slopify__library-meta">Album · Bodzio</span>
              </span>
            </div>
          </aside>
        ) : (
          <>
            <h2 id="record-title">{collection.record.heading}</h2>
            <p className="lede">{collection.record.intro}</p>
          </>
        )}

        <div className="slopify__main">
          <header className="slopify__hero">
            <div className={coverUrl ? 'slopify__cover' : 'slopify__cover slopify__cover--empty'}>
              {coverUrl ? (
                <img src={coverUrl} alt={collection.record.coverAlt} width={800} height={800} />
              ) : (
                <p>{collection.record.album}</p>
              )}
            </div>
            <div className="slopify__hero-copy">
              <p className="slopify__kicker">Album</p>
              <p className="slopify__album">{collection.record.album}</p>
              <p className="slopify__byline">
                Bodzio · {tracks.length} songs · {collection.record.intro}
              </p>
              <button
                className="slopify__play"
                type="button"
                onClick={togglePlayback}
                disabled={!player.playable}
                aria-label={playing ? 'Pause' : 'Play'}
              >
                {playing ? '❚❚' : '▶'}
              </button>
            </div>
          </header>

          <ol className="slopify__tracks">
            <li className="slopify__tracks-head" aria-hidden="true">
              <span>#</span>
              <span>Title</span>
              <span>Time</span>
            </li>
            {tracks.map((track, index) => {
              const available = Boolean(track.src)
              const current = player.index === index
              return (
                <li key={track.id}>
                  <button
                    className="slopify__track"
                    type="button"
                    aria-current={current ? 'true' : undefined}
                    disabled={!available}
                    onClick={() => playSelected(index)}
                  >
                    <span className="slopify__track-index">
                      {current && playing ? '♪' : String(index + 1)}
                    </span>
                    <span>
                      <span className="slopify__track-title">{track.title}</span>
                      <span className="slopify__track-meta">
                        {available ? track.subtitle : 'Recording forthcoming'}
                      </span>
                    </span>
                    <span className="slopify__track-time">{available ? trackDuration(track.id, index) : '—'}</span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>

        {lyrics && lyricsOpen ? (
          <aside className="slopify__lyrics" aria-label="Lyrics">
            <div className="slopify__lyrics-head">
              <p>Lyrics</p>
              <button type="button" onClick={() => setLyricsOpen(false)}>
                Close
              </button>
            </div>
            <div className="slopify__lyrics-body">{lyrics}</div>
          </aside>
        ) : null}

        <div className="slopify__bar">
          <div className="slopify__now">
            {coverUrl ? <img src={coverUrl} alt="" width={56} height={56} /> : null}
            <span>
              <span className="slopify__now-title">{active?.title ?? collection.record.album}</span>
              <span className="slopify__now-meta">Bodzio</span>
            </span>
          </div>

          <div className="slopify__controls">
            <div className="slopify__transport">
              <button type="button" onClick={player.previous} disabled={!player.playable} aria-label="Previous track">
                ⏮
              </button>
              <button
                className="slopify__transport-play"
                type="button"
                onClick={togglePlayback}
                disabled={!player.playable}
                aria-label={playing ? 'Pause' : 'Play'}
              >
                {playing ? '❚❚' : '▶'}
              </button>
              <button type="button" onClick={player.next} disabled={!player.playable} aria-label="Next track">
                ⏭
              </button>
              <button
                type="button"
                onClick={player.toggleRepeat}
                aria-pressed={player.repeat}
                aria-label="Repeat current track"
                title="Just one more turn."
              >
                ↻
              </button>
            </div>
            <div className="slopify__seek">
              <span>{formatTime(player.currentTime)}</span>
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
              <span>{player.hasMetadata ? formatTime(player.duration) : '—:—'}</span>
            </div>
          </div>

          <div className="slopify__extras">
            {lyricsAvailable && lyrics ? (
              <button
                type="button"
                aria-pressed={lyricsOpen}
                onClick={() => setLyricsOpen((value) => !value)}
              >
                Lyrics
              </button>
            ) : null}
            {active?.src ? (
              <a href={active.src} download={active.mediaFile}>
                Save
              </a>
            ) : null}
            <button type="button" onClick={player.toggleMute} aria-pressed={player.muted} aria-label={player.muted ? 'Unmute' : 'Mute'}>
              {player.muted ? '🔇' : '🔊'}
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
        </div>

        <p className="visually-hidden" aria-live="polite">
          {player.error
            ? player.error
            : player.playable
              ? `${active?.title ?? 'Track'} · ${playing ? 'Playing' : 'Ready'}`
              : 'Recording forthcoming'}
        </p>
      </div>
    </section>
  )
}
