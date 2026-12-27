export type DoomgramPost = {
  id: string
  file: string
  alt: string
  caption: string
}

export const doomgramCopy = {
  heading: 'Doomgram',
  motto: 'Infinite scroll. Finite life.',
  intro: 'The algorithm has reached a legally binding conclusion: you are the target audience.',
  handle: '@bodzio.multiverse',
  admissible: 'Admissible',
  admitted: 'Admitted',
  ending: 'You have exhausted all available remedies.',
  endingNote: 'The court recommends a little fresh air.',
  nextTab: 'Put on a record → Slopify',
} as const

export const doomgramPosts: readonly DoomgramPost[] = [
  {
    id: 'golfer',
    file: 'bodzio/feed/golfer.webp',
    alt: 'The Golfer mid-swing.',
    caption: 'Objection to the lie. The ball remains where it is.',
  },
  {
    id: 'driver',
    file: 'bodzio/feed/driver.webp',
    alt: 'The Driver in racing kit.',
    caption: 'A fast-track procedure. In the literal sense.',
  },
  {
    id: 'sailor',
    file: 'bodzio/feed/sailor.webp',
    alt: 'The Sailor on deck.',
    caption: 'All parties agree to be governed by maritime law. Except the wind.',
  },
  {
    id: 'spartan',
    file: 'bodzio/feed/spartan.webp',
    alt: 'The Spartan in armour.',
    caption: 'Motion to retreat. Unanimously rejected.',
  },
  {
    id: 'tarnished',
    file: 'bodzio/feed/tarnished.webp',
    alt: 'The Tarnished Soul.',
    caption: 'The burden of proof was approximately three tonnes.',
  },
  {
    id: 'consigliere',
    file: 'bodzio/feed/consigliere.webp',
    alt: 'The Consigliere.',
    caption: 'Alternative dispute resolution. Extremely alternative.',
  },
]
