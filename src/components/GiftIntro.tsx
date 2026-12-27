import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { giftCopy } from '../content/gift'
import { getAssetUrl } from '../lib/assets'
import { prefersReducedMotion } from '../lib/giftStorage'

type GiftIntroProps = {
  open: boolean
  onDismiss: () => void
}

const OPEN_TIMEOUT_MS = 4800

export function GiftIntro({ open, onDismiss }: GiftIntroProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const openButtonRef = useRef<HTMLButtonElement | null>(null)
  const voucherHeadingRef = useRef<HTMLHeadingElement | null>(null)
  const timeoutRef = useRef<number | null>(null)
  const revealedRef = useRef(false)
  const phaseRef = useRef<'sealed' | 'opening' | 'voucher'>('sealed')
  const headingId = useId()
  const voucherId = useId()

  const startUrl = getAssetUrl('bodzio/gift/gift-start.webp')
  const finishUrl = getAssetUrl('bodzio/gift/gift-finish.webp')
  const videoUrl = getAssetUrl('bodzio/gift/gift-open.mp4')

  const [phase, setPhase] = useState<'sealed' | 'opening' | 'voucher'>('sealed')
  const [videoVisible, setVideoVisible] = useState(false)
  const [showFinish, setShowFinish] = useState(false)
  phaseRef.current = phase

  const clearOpenTimeout = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  const resetVideo = useCallback(() => {
    const video = videoRef.current
    if (!video) {
      return
    }
    video.pause()
    try {
      video.currentTime = 0
    } catch {
      // Some browsers reject seeking before metadata is ready.
    }
  }, [])

  const revealVoucher = useCallback(() => {
    if (revealedRef.current) {
      return
    }
    revealedRef.current = true
    clearOpenTimeout()
    videoRef.current?.pause()
    setShowFinish(true)
    setVideoVisible(false)
    setPhase('voucher')
    window.setTimeout(() => voucherHeadingRef.current?.focus(), prefersReducedMotion() ? 0 : 580)
  }, [clearOpenTimeout, resetVideo])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) {
      return
    }

    if (open && !dialog.open) {
      revealedRef.current = false
      clearOpenTimeout()
      setPhase('sealed')
      setVideoVisible(false)
      setShowFinish(false)
      dialog.showModal()
      window.setTimeout(() => openButtonRef.current?.focus(), 0)
    }

    if (!open && dialog.open) {
      clearOpenTimeout()
      resetVideo()
      if (dialog.contains(document.activeElement)) {
        ;(document.activeElement as HTMLElement | null)?.blur()
      }
      dialog.close()
      window.setTimeout(() => {
        document.getElementById('reel-life-title')?.focus({ preventScroll: true })
      }, 0)
    }
  }, [clearOpenTimeout, open, resetVideo])

  useEffect(() => {
    if (!open) {
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
      document.documentElement.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    return () => {
      clearOpenTimeout()
      resetVideo()
    }
  }, [clearOpenTimeout, resetVideo])

  const unwrap = () => {
    if (phase !== 'sealed' || revealedRef.current) {
      return
    }

    if (prefersReducedMotion() || !videoUrl) {
      revealVoucher()
      return
    }

    setPhase('opening')

    const video = videoRef.current
    if (!video) {
      revealVoucher()
      return
    }

    video.muted = true
    try {
      video.currentTime = 0
    } catch {
      // Ignore seek failures; play() still starts from the beginning when possible.
    }

    timeoutRef.current = window.setTimeout(() => revealVoucher(), OPEN_TIMEOUT_MS)
    void video.play().catch(() => revealVoucher())
  }

  const shellClass = [
    'gift-shell',
    phase === 'opening' ? 'is-opening' : '',
    phase === 'voucher' ? 'is-voucher' : '',
    showFinish ? 'has-finish' : '',
    videoVisible ? 'has-video' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <dialog
      ref={dialogRef}
      className="gift-dialog"
      aria-labelledby={phase === 'voucher' ? voucherId : headingId}
      onCancel={(event) => {
        event.preventDefault()
        onDismiss()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          onDismiss()
        }
      }}
    >
      <div className={shellClass}>
        <div className="gift-stage">
          <div className="gift-stage__media" aria-hidden="true">
            {startUrl ? <img className="gift-stage__start" src={startUrl} alt="" /> : null}
            {finishUrl ? <img className="gift-stage__finish" src={finishUrl} alt="" /> : null}
            {open && videoUrl ? (
              <video
                ref={videoRef}
                className="gift-stage__video"
                src={videoUrl}
                muted
                playsInline
                preload="auto"
                poster={startUrl ?? undefined}
                onPlaying={() => setVideoVisible(true)}
                onEnded={() => {
                  if (phaseRef.current === 'opening') {
                    revealVoucher()
                  }
                }}
                onError={() => {
                  if (phaseRef.current === 'opening') {
                    revealVoucher()
                  }
                }}
              />
            ) : null}
          </div>

          <div className="gift-scrim" aria-hidden="true" />

          <button className="gift-close" type="button" aria-label={giftCopy.skipLabel} onClick={onDismiss}>
            ×
          </button>

          <div className="gift-sealed">
            <div>
              <p className="gift-kicker">{giftCopy.kicker}</p>
              <h2 className="gift-title" id={headingId}>
                {giftCopy.sealedHeading}
              </h2>
            </div>
            <button
              ref={openButtonRef}
              className="btn btn--solid gift-cta"
              type="button"
              onClick={unwrap}
              disabled={phase !== 'sealed'}
            >
              {giftCopy.openCta}
            </button>
          </div>

          <section
            className="gift-voucher"
            aria-labelledby={voucherId}
            aria-hidden={phase !== 'voucher'}
          >
            <p className="gift-kicker">{giftCopy.kicker}</p>
            <h2 className="gift-title" id={voucherId} ref={voucherHeadingRef} tabIndex={-1}>
              {giftCopy.voucherHeading}
            </h2>
            <p className="gift-grant">{giftCopy.grant}</p>
            <p>{giftCopy.session}</p>
            <p className="gift-lives">{giftCopy.lives}</p>
            <p className="gift-value">{giftCopy.value}</p>
            <button
              className="btn btn--solid gift-cta"
              type="button"
              onClick={onDismiss}
              tabIndex={phase === 'voucher' ? 0 : -1}
            >
              {giftCopy.continueCta}
            </button>
          </section>
        </div>
      </div>
    </dialog>
  )
}
