import { useEffect, useId, useRef, useState } from 'react'
import { collection } from '../content/collection'
import {
  FINAL_LINE,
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

type Stats = Record<StatKey, number>

type Phase = 'intro' | 'choice' | 'feedback' | 'ending'

function signed(value: number): string {
  return value > 0 ? `+${value}` : `${value}`
}

export function MinistryGame() {
  const revealRef = useReveal<HTMLElement>()
  const headingId = useId()
  const liveRef = useRef<HTMLDivElement | null>(null)
  const continueRef = useRef<HTMLButtonElement | null>(null)
  const imageUrl = getImageUrl(collection.ministry.imageFile)

  const [phase, setPhase] = useState<Phase>('intro')
  const [turnIndex, setTurnIndex] = useState(0)
  const [stats, setStats] = useState<Stats>({ ...STARTING_STATS })
  const [locked, setLocked] = useState(false)
  const [lastChoice, setLastChoice] = useState<GameChoice | null>(null)

  const turn = gameTurns[turnIndex]
  const ending = phase === 'ending' ? resolveEnding(stats) : null

  useEffect(() => {
    if (phase === 'feedback') {
      continueRef.current?.focus()
    } else if (phase === 'choice' || phase === 'ending') {
      liveRef.current?.focus()
    }
  }, [phase, turnIndex])

  const reset = () => {
    setPhase('intro')
    setTurnIndex(0)
    setStats({ ...STARTING_STATS })
    setLocked(false)
    setLastChoice(null)
  }

  const assumeOffice = () => {
    setPhase('choice')
    setTurnIndex(0)
    setStats({ ...STARTING_STATS })
    setLocked(false)
    setLastChoice(null)
  }

  const choose = (choice: GameChoice) => {
    if (locked || phase !== 'choice') {
      return
    }
    setLocked(true)
    setStats((current) => ({
      treasury: clamp(current.treasury + choice.delta[0], 0, 100),
      credibility: clamp(current.credibility + choice.delta[1], 0, 100),
      sanity: clamp(current.sanity + choice.delta[2], 0, 100),
    }))
    setLastChoice(choice)
    setPhase('feedback')
  }

  const continueTurn = () => {
    if (turnIndex >= gameTurns.length - 1) {
      setPhase('ending')
      setLocked(false)
      return
    }
    setTurnIndex((value) => value + 1)
    setLastChoice(null)
    setLocked(false)
    setPhase('choice')
  }

  return (
    <section className="section section--ink reveal" id="ministry" ref={revealRef} aria-labelledby="ministry-title">
      <div className="wrap">
        <h2 id="ministry-title">{collection.ministry.heading}</h2>
        {phase === 'intro' ? (
          <div className="ministry__intro">
            <div className="ministry__photo">
              {imageUrl ? (
                <img src={imageUrl} alt={collection.ministry.imageAlt} width={1600} height={900} loading="lazy" />
              ) : null}
            </div>
            <div className="ministry__copy">
              <h3>{collection.ministry.gameTitle}</h3>
              <p className="lede">{collection.ministry.subtitle}</p>
              <p className="stack-gap">
                <button className="btn" type="button" onClick={assumeOffice}>
                  {collection.ministry.assumeOffice}
                </button>
              </p>
            </div>
          </div>
        ) : (
          <div className="dossier">
            <div className="stats" aria-label="Cabinet standing">
              {(Object.keys(STAT_LABELS) as StatKey[]).map((key) => (
                <div className="stat" key={key}>
                  <span className="stat__label">{STAT_LABELS[key]}</span>
                  <span className="stat__value">{stats[key]}</span>
                  <div className="stat__bar" aria-hidden="true">
                    <span style={{ width: `${stats[key]}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {phase === 'ending' && ending ? (
              <div className="ending" ref={liveRef} tabIndex={-1} aria-live="polite">
                <h3 id={headingId}>{ending.title}</h3>
                <p className="brief">{ending.sentence}</p>
                <p>{FINAL_LINE}</p>
                <div className="transport">
                  <button className="btn btn--solid" type="button" onClick={assumeOffice}>
                    Replay
                  </button>
                  <a className="btn" href="#record" onClick={reset}>
                    Return to the collection
                  </a>
                </div>
              </div>
            ) : turn ? (
              <div ref={liveRef} tabIndex={-1} aria-live="polite">
                <p className="turn-kicker">
                  Turn {turnIndex + 1} of {gameTurns.length}
                </p>
                <h3 id={headingId}>{turn.title}</h3>
                <p className="brief">{turn.brief}</p>

                {phase === 'choice' ? (
                  <div className="choices">
                    {turn.choices.map((choice) => (
                      <button
                        key={choice.id}
                        className="choice"
                        type="button"
                        disabled={locked}
                        onClick={() => choose(choice)}
                      >
                        {choice.label}
                      </button>
                    ))}
                  </div>
                ) : null}

                {phase === 'feedback' && lastChoice ? (
                  <div className="feedback">
                    <p className="feedback__who">The Permanent Secretary</p>
                    <p className="feedback__line">{lastChoice.response}</p>
                    <div className="deltas">
                      <span>
                        Treasury {signed(lastChoice.delta[0])}
                      </span>
                      <span>
                        Credibility {signed(lastChoice.delta[1])}
                      </span>
                      <span>
                        Sanity {signed(lastChoice.delta[2])}
                      </span>
                    </div>
                    <p className="stack-gap-sm">
                      <button ref={continueRef} className="btn btn--solid" type="button" onClick={continueTurn}>
                        Continue
                      </button>
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  )
}
