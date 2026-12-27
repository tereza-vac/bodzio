import { useEffect, useRef, useState } from 'react'
import { hashForTab, shellTabs, type ShellTabId } from '../content/shell'
import { AiCounsel } from './AiCounsel'
import { BodzioTube } from './BodzioTube'
import { Doomgram } from './Doomgram'
import { DoomgramIcon } from './DoomgramIcon'
import { NastyHub } from './NastyHub'
import { OpenAiIcon } from './OpenAiIcon'
import { RecordPlayer } from './RecordPlayer'
import { SlopifyIcon } from './SlopifyIcon'

type BrowserShellProps = {
  activeTab: ShellTabId
  onSelectTab: (tab: ShellTabId) => void
  pauseTube: number
  pauseRecord: number
  onTubePlay: () => void
  onRecordPlay: () => void
  onPauseMedia: () => void
}

function tabIcon(tab: ShellTabId) {
  if (tab === 'doomgram') {
    return <DoomgramIcon className="av-tab-icon av-tab-icon--doomgram" />
  }

  if (tab === 'record') {
    return <SlopifyIcon className="av-tab-icon av-tab-icon--record" />
  }

  if (tab === 'chatgpt') {
    return <OpenAiIcon className="av-tab-icon av-tab-icon--chatgpt" />
  }

  const glyphs: Record<Exclude<ShellTabId, 'doomgram' | 'record' | 'chatgpt'>, string> = {
    tube: '▶',
    nastyhub: 'N',
    claude: '✳',
  }

  return (
    <span className={`av-tab-icon av-tab-icon--${tab}`} aria-hidden="true">
      {glyphs[tab]}
    </span>
  )
}

export function BrowserShell({
  activeTab,
  onSelectTab,
  pauseTube,
  pauseRecord,
  onTubePlay,
  onRecordPlay,
  onPauseMedia,
}: BrowserShellProps) {
  const [backStack, setBackStack] = useState<ShellTabId[]>([])
  const [forwardStack, setForwardStack] = useState<ShellTabId[]>([])
  const [resetSignal, setResetSignal] = useState(0)
  const lastTab = useRef(activeTab)
  const traverseRef = useRef(false)

  useEffect(() => {
    if (lastTab.current === activeTab) {
      return
    }
    if (!traverseRef.current) {
      setBackStack((stack) => [...stack, lastTab.current])
      setForwardStack([])
    }
    traverseRef.current = false
    lastTab.current = activeTab
  }, [activeTab])

  useEffect(() => {
    const tab = document.getElementById(`tab-${activeTab}`)
    const strip = tab?.parentElement
    if (!tab || !strip) {
      return
    }
    const left = tab.offsetLeft - 8
    const right = tab.offsetLeft + tab.offsetWidth + 8
    if (left < strip.scrollLeft) {
      strip.scrollLeft = Math.max(0, left)
    } else if (right > strip.scrollLeft + strip.clientWidth) {
      strip.scrollLeft = right - strip.clientWidth
    }
  }, [activeTab])

  const navigateTo = (tab: ShellTabId) => {
    onSelectTab(tab)
    const hash = hashForTab(tab)
    if (window.location.hash !== `#${hash}`) {
      window.history.pushState(null, '', `${window.location.pathname}${window.location.search}#${hash}`)
    }
  }

  const goBack = () => {
    const previous = backStack[backStack.length - 1]
    if (!previous) {
      return
    }
    traverseRef.current = true
    setBackStack((stack) => stack.slice(0, -1))
    setForwardStack((stack) => [activeTab, ...stack])
    navigateTo(previous)
  }

  const goForward = () => {
    const next = forwardStack[0]
    if (!next) {
      return
    }
    traverseRef.current = true
    setForwardStack((stack) => stack.slice(1))
    setBackStack((stack) => [...stack, activeTab])
    navigateTo(next)
  }

  const resetView = () => {
    onPauseMedia()
    setResetSignal((value) => value + 1)
    const panel = document.getElementById('collection')
    panel?.scrollIntoView({ behavior: 'auto' })
  }

  const activeHash = hashForTab(activeTab)

  return (
    <section className="section section--ink browser-shell" id="collection" aria-label="Bodzio browser">
      <div className="wrap browser-shell__wrap">
        <div className="av-browser">
          <nav className="av-browser__tabs" aria-label="Browser tabs">
            {shellTabs.map((tab) => (
              <a
                key={tab.id}
                href={`#${tab.hash}`}
                className={tab.id === activeTab ? 'av-browser__tab is-active' : 'av-browser__tab'}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={tab.id === activeTab}
                aria-controls={`panel-${tab.id}`}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                    return
                  }
                  event.preventDefault()
                  navigateTo(tab.id)
                }}
              >
                {tabIcon(tab.id)}
                <span className="av-browser__tab-label">{tab.label}</span>
              </a>
            ))}
          </nav>

          <div className="av-browser__toolbar">
            <button
              type="button"
              className="av-browser__tool"
              aria-label="Previous tab"
              onClick={goBack}
              disabled={backStack.length === 0}
            >
              ‹
            </button>
            <button
              type="button"
              className="av-browser__tool"
              aria-label="Next tab"
              onClick={goForward}
              disabled={forwardStack.length === 0}
            >
              ›
            </button>
            <button
              type="button"
              className="av-browser__tool av-browser__refresh"
              aria-label="Reset current view"
              onClick={resetView}
            >
              ↻
            </button>
            <div className="av-browser__address" aria-label={`Current view: bodzio.fun/#${activeHash}`}>
              <span className="av-browser__site-dot" aria-hidden="true" />
              <span className="av-browser__domain">bodzio.fun</span>
              <span className="av-browser__path">/#{activeHash}</span>
            </div>
            <span className="av-browser__signature">ARS VIVENDI</span>
          </div>

          <div className="av-browser__viewport">
            <div
              className="browser-panel"
              role="tabpanel"
              id="panel-tube"
              aria-labelledby="tab-tube"
              hidden={activeTab !== 'tube'}
            >
              <div id="reel-life">
                <BodzioTube
                  active={activeTab === 'tube'}
                  pauseSignal={pauseTube}
                  resetSignal={resetSignal}
                  onPlaybackStart={onTubePlay}
                  onPauseMedia={onPauseMedia}
                  onOpenDoomgram={() => navigateTo('doomgram')}
                />
              </div>
            </div>

            <div
              className="browser-panel"
              role="tabpanel"
              id="panel-doomgram"
              aria-labelledby="tab-doomgram"
              hidden={activeTab !== 'doomgram'}
            >
              <div id="doomgram">
                <Doomgram onOpenRecord={() => navigateTo('record')} />
              </div>
            </div>

            <div
              className="browser-panel browser-panel--slopify"
              role="tabpanel"
              id="panel-record"
              aria-labelledby="tab-record"
              hidden={activeTab !== 'record'}
            >
              <span id="slopify" className="visually-hidden">
                Slopify
              </span>
              <RecordPlayer embedded pauseSignal={pauseRecord} onPlaybackStart={onRecordPlay} />
            </div>

            <div
              className="browser-panel browser-panel--nasty"
              role="tabpanel"
              id="panel-nastyhub"
              aria-labelledby="tab-nastyhub"
              hidden={activeTab !== 'nastyhub'}
            >
              <div id="after-hours">
                <NastyHub />
              </div>
            </div>

            <div
              className="browser-panel"
              role="tabpanel"
              id="panel-claude"
              aria-labelledby="tab-claude"
              hidden={activeTab !== 'claude'}
            >
              <div id="claude">
                <AiCounsel variant="claude" onReturn={() => navigateTo('tube')} />
              </div>
            </div>

            <div
              className="browser-panel"
              role="tabpanel"
              id="panel-chatgpt"
              aria-labelledby="tab-chatgpt"
              hidden={activeTab !== 'chatgpt'}
            >
              <div id="chatgpt">
                <AiCounsel variant="chatgpt" onReturn={() => navigateTo('tube')} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
