import { collection } from '../content/collection'
import { useReveal } from '../hooks/useReveal'

export function FinePrint() {
  const revealRef = useReveal<HTMLElement>()
  const note = collection.finePrint.personalNote

  return (
    <section className="section section--paper reveal fine-print" id="fine-print" ref={revealRef} aria-labelledby="fine-print-title">
      <div className="wrap">
        <h2 id="fine-print-title">{collection.finePrint.heading}</h2>
        <div className="fine-print__note">
          {note.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
