import { useCallback, useEffect, useRef, useState } from 'react'

export type PlayerTrack = {
  id: string
  title: string
  src: string | null
}

type PlayerStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error'

export function useAudioPlayer(tracks: PlayerTrack[]) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const tracksRef = useRef(tracks)
  const indexRef = useRef(0)
  const initiatedRef = useRef(false)
  const repeatRef = useRef(false)

  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState<PlayerStatus>('idle')
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(1)
  const [repeat, setRepeat] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasMetadata, setHasMetadata] = useState(false)

  tracksRef.current = tracks
  indexRef.current = index
  repeatRef.current = repeat

  const current = tracks[index] ?? null
  const playable = Boolean(current?.src)

  const ensureAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio()
      audio.preload = 'metadata'
      audioRef.current = audio
    }
    return audioRef.current
  }, [])

  const loadTrack = useCallback(
    (nextIndex: number, autoplay: boolean) => {
      const track = tracksRef.current[nextIndex]
      const audio = ensureAudio()

      setIndex(nextIndex)
      indexRef.current = nextIndex
      setCurrentTime(0)
      setDuration(0)
      setHasMetadata(false)
      setError(null)

      if (!track?.src) {
        audio.removeAttribute('src')
        audio.load()
        setStatus('idle')
        return
      }

      setStatus('loading')
      audio.src = track.src
      audio.load()

      if (autoplay) {
        void audio.play().then(
          () => {
            initiatedRef.current = true
            setStatus('playing')
          },
          () => {
            setStatus('paused')
            setError('Playback could not start.')
          },
        )
      } else {
        setStatus('paused')
      }
    },
    [ensureAudio],
  )

  useEffect(() => {
    const audio = ensureAudio()

    const onLoaded = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
      setHasMetadata(true)
      setStatus((prev) => (prev === 'loading' ? 'paused' : prev))
    }
    const onTime = () => setCurrentTime(audio.currentTime)
    const onPlay = () => setStatus('playing')
    const onPause = () => {
      if (!audio.ended) {
        setStatus('paused')
      }
    }
    const onError = () => {
      setStatus('error')
      setError('This recording could not be loaded.')
      setHasMetadata(false)
    }
    const onEnded = () => {
      if (repeatRef.current) {
        audio.currentTime = 0
        void audio.play().catch(() => setStatus('paused'))
        return
      }

      const nextIndex = indexRef.current + 1
      const nextTrack = tracksRef.current[nextIndex]
      if (initiatedRef.current && nextTrack?.src) {
        loadTrack(nextIndex, true)
        return
      }

      setStatus('paused')
      setCurrentTime(audio.duration || 0)
    }

    audio.addEventListener('loadedmetadata', onLoaded)
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    audio.addEventListener('ended', onEnded)

    return () => {
      audio.pause()
      audio.removeEventListener('loadedmetadata', onLoaded)
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audio.removeEventListener('ended', onEnded)
    }
  }, [ensureAudio, loadTrack])

  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      audio.muted = muted
      audio.volume = volume
    }
  }, [muted, volume])

  useEffect(() => {
    const firstPlayable = tracks.findIndex((track) => track.src)
    if (firstPlayable >= 0) {
      loadTrack(firstPlayable, false)
    }
  }, [loadTrack, tracks])

  const play = useCallback(async () => {
    const track = tracksRef.current[indexRef.current]
    if (!track?.src) {
      return
    }

    const audio = ensureAudio()
    if (!audio.getAttribute('src')) {
      loadTrack(indexRef.current, true)
      return
    }

    try {
      await audio.play()
      initiatedRef.current = true
      setStatus('playing')
      setError(null)
    } catch {
      setStatus('paused')
      setError('Playback could not start.')
    }
  }, [ensureAudio, loadTrack])

  const pause = useCallback(() => {
    audioRef.current?.pause()
    setStatus('paused')
  }, [])

  const toggle = useCallback(() => {
    if (status === 'playing') {
      pause()
    } else {
      void play()
    }
  }, [pause, play, status])

  const selectTrack = useCallback(
    (nextIndex: number) => {
      const track = tracksRef.current[nextIndex]
      if (!track?.src) {
        setIndex(nextIndex)
        return
      }
      loadTrack(nextIndex, true)
    },
    [loadTrack],
  )

  const previous = useCallback(() => {
    const audio = audioRef.current
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0
      setCurrentTime(0)
      return
    }
    const nextIndex = Math.max(0, indexRef.current - 1)
    if (nextIndex === indexRef.current) {
      if (audio) {
        audio.currentTime = 0
        setCurrentTime(0)
      }
      return
    }
    loadTrack(nextIndex, initiatedRef.current || status === 'playing')
  }, [loadTrack, status])

  const next = useCallback(() => {
    const nextIndex = Math.min(tracksRef.current.length - 1, indexRef.current + 1)
    if (nextIndex === indexRef.current) {
      return
    }
    loadTrack(nextIndex, initiatedRef.current || status === 'playing')
  }, [loadTrack, status])

  const seek = useCallback((time: number) => {
    const audio = audioRef.current
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) {
      return
    }
    const nextTime = Math.min(Math.max(0, time), audio.duration)
    audio.currentTime = nextTime
    setCurrentTime(nextTime)
  }, [])

  const toggleMute = useCallback(() => {
    setMuted((value) => !value)
  }, [])

  const changeVolume = useCallback((value: number) => {
    const nextVolume = Math.min(1, Math.max(0, value))
    setVolume(nextVolume)
    if (nextVolume > 0) {
      setMuted(false)
    }
  }, [])

  const toggleRepeat = useCallback(() => {
    setRepeat((value) => !value)
  }, [])

  return {
    current,
    index,
    status,
    currentTime,
    duration,
    muted,
    volume,
    repeat,
    error,
    hasMetadata,
    playable,
    play,
    pause,
    toggle,
    selectTrack,
    previous,
    next,
    seek,
    toggleMute,
    changeVolume,
    toggleRepeat,
  }
}
