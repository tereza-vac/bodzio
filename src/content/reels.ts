export type ReelConfig = {
  id: string
  title: string
  motto: string
  posterFile: string | null
  videoFile: string | null
  posterAlt: string
}

export const reelLifeCopy = {
  heading: 'REEL LIFE',
  subtitle: 'Other Lives, Pending Approval.',
  intro: 'Choose your reality. Keep your character.',
  finale: 'This website was AI-generated. The affection was not.',
  back: 'Back to the collection',
} as const

export const reels: readonly ReelConfig[] = [
  {
    id: 'golfer',
    title: 'The Golfer',
    motto: 'One good shot does not establish a precedent.',
    posterFile: 'reels/01-golfer.png',
    videoFile: 'reels/01-golfer.mp4',
    posterAlt: 'The Golfer on a sunlit course.',
  },
  {
    id: 'driver',
    title: 'The Driver',
    motto: 'The fastest line is rarely the straightest.',
    posterFile: 'reels/02-driver.png',
    videoFile: 'reels/02-driver.mp4',
    posterAlt: 'The Driver beside a vintage racing car.',
  },
  {
    id: 'sailor',
    title: 'The Sailor',
    motto: 'A compass can give you a bearing, but not a purpose.',
    posterFile: 'reels/03-sailor.png',
    videoFile: 'reels/03-sailor.mp4',
    posterAlt: 'The Sailor at the helm.',
  },
  {
    id: 'spartan',
    title: 'The Spartan',
    motto: 'Not everything worth defending can be won.',
    posterFile: 'reels/04-spartan.png',
    videoFile: 'reels/04-spartan.mp4',
    posterAlt: 'The Spartan in bronze armour.',
  },
  {
    id: 'tarnished',
    title: 'The Tarnished Soul',
    motto: 'Not every victory needs a witness.',
    posterFile: 'reels/05-tarnished.png',
    videoFile: 'reels/05-tarnished.mp4',
    posterAlt: 'The Tarnished Soul before a fallen giant.',
  },
  {
    id: 'consigliere',
    title: 'The Consigliere',
    motto: 'The best agreements require no enforcement.',
    posterFile: 'reels/06-consigliere.png',
    videoFile: 'reels/06-consigliere.mp4',
    posterAlt: 'The Consigliere at a quiet desk.',
  },
  {
    id: 'real-life',
    title: 'The Real Life',
    motto: "Of all possible lives, I'm rather fond of this one.",
    posterFile: null,
    videoFile: null,
    posterAlt: '',
  },
]
