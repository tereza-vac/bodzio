import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserShell } from './components/BrowserShell'
import { FinePrint } from './components/FinePrint'
import { Footer } from './components/Footer'
import { GiftIntro } from './components/GiftIntro'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MinistryGame } from './components/MinistryGame'
import { Road } from './components/Road'
import { tabFromHash, type ShellTabId } from './content/shell'
import {
  clearGiftQueryParam,
  hasHonouredDeepLink,
  markGiftOpened,
  prefersReducedMotion,
  shouldForceGiftReplay,
  wasGiftOpened,
} from './lib/giftStorage'

function shouldShowGiftOnLoad(): boolean {
  if (shouldForceGiftReplay()) {
    return true
  }
  if (hasHonouredDeepLink()) {
    return false
  }
  return !wasGiftOpened()
}

function initialTab(): ShellTabId {
  return tabFromHash(window.location.hash) ?? 'tube'
}

function focusShellTarget(tab: ShellTabId) {
  const headingIds: Record<ShellTabId, string> = {
    tube: 'reel-life-title',
    doomgram: 'doomgram-title',
    record: 'record-title',
    nastyhub: 'after-hours-title',
    claude: 'claude-title',
    chatgpt: 'chatgpt-title',
  }
  const panelIds: Record<ShellTabId, string> = {
    tube: 'reel-life',
    doomgram: 'doomgram',
    record: 'record',
    nastyhub: 'after-hours',
    claude: 'claude',
    chatgpt: 'chatgpt',
  }

  const run = () => {
    const target = document.getElementById('collection') ?? document.getElementById(panelIds[tab])
    const heading = document.getElementById(headingIds[tab])
    target?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    heading?.focus({ preventScroll: true })
  }

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(run)
  })
}

function afterGiftClosed(callback: () => void) {
  const started = performance.now()
  const tick = () => {
    const dialog = document.querySelector('dialog.gift-dialog')
    const stillOpen = dialog instanceof HTMLDialogElement && dialog.open
    if (stillOpen && performance.now() - started < 600) {
      window.requestAnimationFrame(tick)
      return
    }
    callback()
  }
  window.requestAnimationFrame(tick)
}

export default function App() {
  const [pauseMusic, setPauseMusic] = useState(0)
  const [pauseCinema, setPauseCinema] = useState(0)
  const [pauseTube, setPauseTube] = useState(0)
  const [giftOpen, setGiftOpen] = useState(shouldShowGiftOnLoad)
  const [activeTab, setActiveTab] = useState<ShellTabId>(initialTab)
  const giftWasOpen = useRef(giftOpen)

  const pauseShellMedia = useCallback(() => {
    setPauseMusic((value) => value + 1)
    setPauseTube((value) => value + 1)
    setPauseCinema((value) => value + 1)
  }, [])

  const handleCinemaStart = useCallback(() => {
    setPauseMusic((value) => value + 1)
    setPauseTube((value) => value + 1)
  }, [])

  const handlePlaybackStart = useCallback(() => {
    setPauseCinema((value) => value + 1)
    setPauseTube((value) => value + 1)
  }, [])

  const handleTubePlay = useCallback(() => {
    setPauseMusic((value) => value + 1)
    setPauseCinema((value) => value + 1)
  }, [])

  const selectTab = useCallback(
    (tab: ShellTabId) => {
      setActiveTab(tab)
      pauseShellMedia()
    },
    [pauseShellMedia],
  )

  useEffect(() => {
    const syncFromLocation = () => {
      const tab = tabFromHash(window.location.hash)
      if (!tab) {
        return
      }
      setActiveTab(tab)
      pauseShellMedia()
      focusShellTarget(tab)
    }

    window.addEventListener('hashchange', syncFromLocation)
    window.addEventListener('popstate', syncFromLocation)
    return () => {
      window.removeEventListener('hashchange', syncFromLocation)
      window.removeEventListener('popstate', syncFromLocation)
    }
  }, [pauseShellMedia])

  const dismissGift = useCallback(() => {
    markGiftOpened()
    clearGiftQueryParam()
    setGiftOpen(false)
    setActiveTab('tube')
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#reel-life`)
    window.setTimeout(() => {
      document.getElementById('collection')?.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      })
      document.getElementById('reel-life-title')?.focus({ preventScroll: true })
    }, 160)
  }, [])

  const reopenGift = useCallback(() => {
    setGiftOpen(true)
  }, [])

  useEffect(() => {
    if (giftWasOpen.current && !giftOpen) {
      afterGiftClosed(() => {
        focusShellTarget('tube')
        window.setTimeout(() => focusShellTarget('tube'), 120)
      })
    }
    giftWasOpen.current = giftOpen
  }, [giftOpen])

  const handleSelectTab = useCallback(
    (tab: ShellTabId) => {
      selectTab(tab)
      focusShellTarget(tab)
    },
    [selectTab],
  )

  const enterTube = useCallback(() => {
    handleSelectTab('tube')
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${window.location.search}#reel-life`,
    )
  }, [handleSelectTab])

  return (
    <>
      <a className="skip-link" href="#reel-life">
        Skip to BodzioTube
      </a>
      <Header />
      <main>
        <Hero onEnterTube={enterTube} />
        <BrowserShell
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          pauseTube={pauseTube}
          pauseRecord={pauseMusic}
          onTubePlay={handleTubePlay}
          onRecordPlay={handlePlaybackStart}
          onPauseMedia={pauseShellMedia}
        />
        <MinistryGame />
        <Road onCinemaStart={handleCinemaStart} pauseSignal={pauseCinema} />
        <FinePrint />
      </main>
      <Footer onReopenGift={reopenGift} />
      <GiftIntro open={giftOpen} onDismiss={dismissGift} />
    </>
  )
}
