import { epilogueCopy } from '../content/epilogue'
import { giftCopy } from '../content/gift'

type FooterProps = {
  onReopenGift: () => void
}

export function Footer({ onReopenGift }: FooterProps) {
  return (
    <footer className="av-finale-footer">
      <p>{epilogueCopy.footer}</p>
      <button className="av-finale-text-link" type="button" onClick={onReopenGift}>
        {giftCopy.reopen} <span aria-hidden="true">↗</span>
      </button>
    </footer>
  )
}
