import { useEffect, useRef, useState } from 'react'
import { collection } from '../content/collection'
import { epilogueCopy, personalNote as draftNote } from '../content/epilogue'
import { getImageUrl } from '../lib/assets'

export function FinePrint() {
  const [opened, setOpened] = useState(false)
  const [openReady, setOpenReady] = useState(false)
  const letterRef = useRef<HTMLDivElement>(null)
  const sealedUrl = getImageUrl('bodzio/epilogue/sealed-letter.webp')
  const openedUrl = getImageUrl('bodzio/epilogue/opened-letter.webp')
  const note = collection.finePrint.personalNote.supplied
    ? collection.finePrint.personalNote.paragraphs
    : draftNote

  useEffect(() => {
    if (!openedUrl) {
      setOpenReady(true)
      return
    }

    const image = new Image()
    const markReady = () => setOpenReady(true)
    image.addEventListener('load', markReady)
    image.addEventListener('error', markReady)
    image.src = openedUrl
    if (image.complete) {
      markReady()
    }

    return () => {
      image.removeEventListener('load', markReady)
      image.removeEventListener('error', markReady)
    }
  }, [openedUrl])

  useEffect(() => {
    if (opened) {
      letterRef.current?.focus()
    }
  }, [opened])

  const openLetter = () => {
    setOpened(true)
  }

  return (
    <section className="av-finale-letter" id="fine-print" aria-labelledby="fine-print-title">
      <div className={`av-finale-letter__art${opened && openReady ? ' is-open' : ''}`}>
        {sealedUrl ? (
          <img
            src={sealedUrl}
            alt="An ivory envelope sealed with burgundy wax on a green leather writing desk"
            width={960}
            height={640}
            loading="lazy"
            decoding="async"
            aria-hidden={opened && openReady}
          />
        ) : null}
        {openedUrl ? (
          <img
            className="av-finale-letter__open-art"
            src={openedUrl}
            alt="The same envelope, opened to reveal a blank letter"
            width={960}
            height={640}
            loading="lazy"
            decoding="async"
            aria-hidden={!(opened && openReady)}
          />
        ) : null}
      </div>
      <div className="av-finale-letter__body">
        <h2 className="av-finale-section-title" id="fine-print-title">
          {collection.finePrint.heading}
        </h2>
        {!opened ? (
          <div className="av-finale-letter__closed">
            <p>{epilogueCopy.letterCaption}</p>
            <button
              type="button"
              className="av-finale-action av-finale-action--dark"
              onClick={openLetter}
              aria-expanded="false"
              aria-controls="av-letter-note"
            >
              Open the letter <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : (
          <div id="av-letter-note" className="av-finale-letter__note" tabIndex={-1} ref={letterRef}>
            {note.map((paragraph) => (
              <p lang="cs" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <p className="av-finale-letter__afterword">{epilogueCopy.letterAfterword}</p>
          </div>
        )}
      </div>
    </section>
  )
}