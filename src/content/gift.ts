export const GIFT_STORAGE_KEY = 'ars-vivendi:gift-opened:v1'

export const giftCopy = {
  kicker: 'ARS VIVENDI · CHRISTMAS EDITION',
  sealedHeading: 'A private audience with yourself.',
  openCta: 'Open your gift',
  skipLabel: 'Skip gift',
  voucherHeading: 'Congratulations, Bodzio.',
  grant: "You've been granted unrestricted access to your own multiverse.",
  session: 'One complimentary session of algorithmic self-indulgence.',
  lives: 'Six lives. One gentleman. No further optimisation required.',
  value: 'No monetary value. Considerable sentimental value.',
  continueCta: 'Let the doomscrolling begin.',
  reopen: 'Reopen gift',
} as const

export const giftDeepLinks = new Set([
  'record',
  'slopify',
  'ministry',
  'road',
  'reel-life',
  'doomgram',
  'lexagram',
  'after-hours',
  'claude',
  'chatgpt',
  'fine-print',
])
