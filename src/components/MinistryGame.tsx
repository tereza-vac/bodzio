import { useEffect, useRef, useState } from 'react'
import { collection } from '../content/collection'
import {
  FINAL_LINE,
  FINAL_THOUGHT,
  STARTING_STATS,
  STAT_LABELS,
  gameTurns,
  resolveEnding,
  type GameChoice,
  type StatKey,
} from '../content/game'
import { useReveal } from '../hooks/useReveal'
import { getImageUrl } from '../lib/assets'
import { clamp } from '../lib/format'
import '../styles/ministry-game.css'

type Stats = Record<StatKey, number>
type Phase = 'intro' | 'choice' | 'feedback' | 'ending'

const STAT_KEYS = Object.keys(STAT_LABELS) as StatKey[]
const SYMBOLS: Record<StatKey, string> = {
  treasury: '£',
  credibility: '♜',
  sanity: '◇',
}

function signed(value: number): string {
  if (value > 0) {
    return `+${value}`
  }
  if (value < 0) {
    return `−${Math.abs(value)}`
  }
  return '±0'
}

function applyChoice(stats: Stats, choice: GameChoice): { stats: Stats; actual: Stats } {
  const next = {
    treasury: clamp(stats.treasury + choice.delta[0], 0, 100),
    credibility: clamp(stats.credibility + choice.delta[1], 0, 100),
    sanity: clamp(stats.sanity + choice.delta[2], 0, 100),
  }
  return {
    stats: next,
    actual: {
      treasury: next.treasury - stats.treasury,
      credibility: next.credibility - stats.credibility,
      sanity: next.sanity - stats.sanity,
    },
  }
}

export function MinistryGame() {
  const revealRef = useReveal<HTMLElement>()
  const titleRef = useRef<HTMLHeadingElement | null>(null)
  const feedbackRef = useRef<HTMLDivElement | null>(null)
  const continueRef = useRef<HTMLButtonElement | null>(null)
  const firstRender = useRef(true)
  const lockedRef = useRef(false)
  const atlasUrl = getImageUrl('bodzio/ministry/atlas.webp')
  const verdictUrl = getImageUrl('bodzio/ministry/06-verdict.webp')

  const [phase, setPhase] = useState<Phase>('intro')
  const [turnIndex, setTurnIndex] = useState(0)
  const [stats, setStats] = useState<Stats>({ ...STARTING_STATS })
  const [locked, setLocked] = useState(false)
  const [lastChoice, setLastChoice] = useState<GameChoice | null>(null)
  const [actualDelta, setActualDelta] = useState<Stats | null>(null)

  const turn = gameTurns[turnIndex]
  const ending = phase === 'ending' ? resolveEnding(stats) : null
  const caseArt = turn ? getImageUrl(turn.imageFile) : null

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (phase === 'feedback') {
      feedbackRef.current?.focus()
      continueRef.current?.focus()
    } else {
      titleRef.current?.focus()
    }
  }, [phase, turnIndex])

  const reset = () => {
    lockedRef.current = false
    setPhase('intro')
    setTurnIndex(0)
    setStats({ ...STARTING_STATS })
    setLocked(false)
    setLastChoice(null)
    setActualDelta(null)
  }

  const assumeOffice = () => {
    lockedRef.current = false
    setPhase('choice')
    setTurnIndex(0)
    setStats({ ...STARTING_STATS })
    setLocked(false)
    setLastChoice(null)
    setActualDelta(null)
  }

  const choose = (choice: GameChoice) => {
    if (lockedRef.current || phase !== 'choice') {
      return
    }
    lockedRef.current = true
    const result = applyChoice(stats, choice)
    setLocked(true)
    setStats(result.stats)
    setActualDelta(result.actual)
    setLastChoice(choice)
    setPhase('feedback')
  }

  const continueTurn = () => {
    if (turnIndex >= gameTurns.length - 1) {
      setLastChoice(null)
      setActualDelta(null)
      setPhase('ending')
      setLocked(false)
      return
    }
    setTurnIndex((value) => value + 1)
    setLastChoice(null)
    setActualDelta(null)
    lockedRef.current = false
    setLocked(false)
    setPhase('choice')
  }

  return (
    <section className="section section--ink reveal" id="ministry" ref={revealRef} aria-labelledby="ministry-title">
      <div className="wrap">
        <div className="ms-game">
          <header className="ms-masthead">
            <div className="ms-masthead__identity">
              <span className="ms-seal" aria-hidden="true">
                ♜
              </span>
              <div>
                <p>{collection.ministry.heading}</p>
                <h2 id="ministry-title" ref={titleRef} tabIndex={-1}>
                  {collection.ministry.gameTitle}
                </h2>
              </div>
            </div>
            <span className="ms-masthead__office">Minister Bodzio</span>
          </header>

          {phase !== 'intro' ? (
            <div className="ms-resources" aria-label="State of the realm">
              {STAT_KEYS.map((key, index) => (
                <div className={`ms-resource ms-resource--${index}`} key={key}>
                  <div className="ms-resource__top">
                    <span className="ms-resource__symbol" aria-hidden="true">
                      {SYMBOLS[key]}
                    </span>
                    <span>{STAT_LABELS[key]}</span>
                  </div>
                  <div className="ms-resource__reading">
                    <strong>{stats[key]}</strong>
                    {actualDelta ? (
                      <span className={`ms-delta ${actualDelta[key] > 0 ? 'is-up' : actualDelta[key] < 0 ? 'is-down' : ''}`}>
                        {signed(actualDelta[key])}
                      </span>
                    ) : null}
                  </div>
                  <div
                    className="ms-resource__track"
                    role="progressbar"
                    aria-label={STAT_LABELS[key]}
                    aria-valuenow={stats[key]}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <span style={{ width: `${stats[key]}%` }} />
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          <div className="ms-layout">
            <article className="ms-dossier">
              {phase === 'intro' ? (
                <div className="ms-intro">
                  <p className="ms-kicker">Cabinet briefing</p>
                  <h3>A kingdom. Five decisions. One evening.</h3>
                  <p>{collection.ministry.subtitle}</p>
                  <p>Keep an eye on the Treasury, your Credibility, and your Sanity. Every decision has consequences. There is no perfect score.</p>
                  <button className="ms-primary" type="button" onClick={assumeOffice}>
                    {collection.ministry.assumeOffice} <span aria-hidden="true">→</span>
                  </button>
                </div>
              ) : null}

              {phase === 'choice' || phase === 'feedback' ? (
                turn ? (
                  <>
                    <div className="ms-case-header">
                      <div>
                        <p className="ms-kicker">
                          Turn {turnIndex + 1} of {gameTurns.length}
                        </p>
                        <h3>{turn.title}</h3>
                      </div>
                      {caseArt ? (
                        <img className="ms-case-art" src={caseArt} width={640} height={480} alt={turn.imageAlt} decoding="async" />
                      ) : null}
                    </div>
                    <p className="ms-brief">{turn.brief}</p>
                    <div className="ms-decisions" aria-label="Decisions">
                      {turn.choices.map((choice) => (
                        <button
                          key={choice.id}
                          className={lastChoice?.id === choice.id ? 'ms-decision is-selected' : 'ms-decision'}
                          type="button"
                          disabled={locked}
                          onClick={() => choose(choice)}
                        >
                          <span>{choice.label}</span>
                          <span className="ms-decision__arrow" aria-hidden="true">
                            {lastChoice?.id === choice.id ? '✓' : '›'}
                          </span>
                        </button>
                      ))}
                    </div>
                    {phase === 'feedback' && lastChoice && actualDelta ? (
                      <div className="ms-feedback" ref={feedbackRef} tabIndex={-1} aria-live="polite">
                        <p className="ms-kicker">The Permanent Secretary</p>
                        <blockquote>“{lastChoice.response}”</blockquote>
                        <div className="ms-feedback__deltas">
                          {STAT_KEYS.map((key) => (
                            <span key={key}>
                              {STAT_LABELS[key]}{' '}
                              <b className={actualDelta[key] > 0 ? 'is-up' : actualDelta[key] < 0 ? 'is-down' : ''}>
                                {signed(actualDelta[key])}
                              </b>
                            </span>
                          ))}
                        </div>
                        <button ref={continueRef} className="ms-primary" type="button" onClick={continueTurn}>
                          {turnIndex + 1 === gameTurns.length ? 'Review the minutes' : 'Next matter'}{' '}
                          <span aria-hidden="true">→</span>
                        </button>
                      </div>
                    ) : null}
                  </>
                ) : null
              ) : null}

              {phase === 'ending' && ending ? (
                <div className="ms-verdict" aria-live="polite">
                  {verdictUrl ? (
                    <img
                      src={verdictUrl}
                      className="ms-verdict__art"
                      width={640}
                      height={480}
                      alt="A quiet cabinet room and closed dossier at sunset"
                      decoding="async"
                    />
                  ) : null}
                  <p className="ms-kicker">Final cabinet minutes</p>
                  <h3>{ending.title}</h3>
                  <p>{ending.sentence}</p>
                  <p className="ms-final-line">{FINAL_LINE}</p>
                  <p className="ms-final-thought">{FINAL_THOUGHT}</p>
                  <div className="ms-verdict__actions">
                    <button className="ms-primary" type="button" onClick={assumeOffice}>
                      Play again
                    </button>
                    <a className="ms-secondary" href="#slopify" onClick={reset}>
                      Return to the collection
                    </a>
                  </div>
                </div>
              ) : null}
            </article>

            <aside className="ms-atlas" aria-label="Campaign progress">
              <div className="ms-atlas__frame">
                {atlasUrl ? (
                  <img src={atlasUrl} width={1600} height={900} alt="Illustrated map of a fictional kingdom" loading="lazy" decoding="async" />
                ) : null}
                {phase !== 'intro'
                  ? gameTurns.map((matter, index) => {
                      const complete = phase === 'ending' || index < turnIndex
                      const current = phase !== 'ending' && index === turnIndex
                      return (
                        <span
                          aria-hidden="true"
                          key={matter.id}
                          className={`ms-atlas__pin ${complete ? 'is-complete' : current ? 'is-current' : 'is-future'}`}
                          style={{ left: `${matter.point[0]}%`, top: `${matter.point[1]}%` }}
                        >
                          {complete ? '✓' : index + 1}
                        </span>
                      )
                    })
                  : null}
              </div>
              <ol className="ms-campaign">
                {gameTurns.map((matter, index) => {
                  const complete = phase === 'ending' || (phase !== 'intro' && index < turnIndex)
                  const current = phase !== 'intro' && phase !== 'ending' && index === turnIndex
                  return (
                    <li
                      key={matter.id}
                      aria-current={current ? 'step' : undefined}
                      className={complete ? 'is-complete' : current ? 'is-current' : ''}
                    >
                      <span className="ms-campaign__node" aria-hidden="true">
                        {complete ? '✓' : index + 1}
                      </span>
                      <span>{matter.chapter}</span>
                    </li>
                  )
                })}
              </ol>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
