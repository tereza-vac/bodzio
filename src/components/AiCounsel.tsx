import { counselCopy } from '../content/bonus'
import { OpenAiIcon } from './OpenAiIcon'

type AiCounselProps = {
  variant: 'claude' | 'chatgpt'
  onReturn: () => void
}

export function AiCounsel({ variant, onReturn }: AiCounselProps) {
  const heading = variant === 'claude' ? counselCopy.claudeHeading : counselCopy.chatgptHeading
  const answer = variant === 'claude' ? counselCopy.claudeAnswer : counselCopy.chatgptAnswer
  const headingId = variant === 'claude' ? 'claude-title' : 'chatgpt-title'

  return (
    <div className="counsel">
      <h2 id={headingId} tabIndex={-1}>
        {variant === 'chatgpt' ? <OpenAiIcon className="counsel-mark" /> : null}
        {heading}
      </h2>
      <p className="counsel-question">{counselCopy.question}</p>
      <p className="counsel-answer">{answer}</p>
      <p>
        <button className="btn" type="button" onClick={onReturn}>
          {counselCopy.returnCta}
        </button>
      </p>
    </div>
  )
}
