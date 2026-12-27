export type TubeFilm = {
  id: string
  character: string
  title: string
  duration: string
  endCard: string
  posterFile: string
  videoFile: string
  posterAlt: string
}

export const tubeCopy = {
  heading: 'BodzioTube',
  subtitle: 'Six other lives. One perfectly good original.',
  nextTab: 'A little more scrolling → Doomgram',
  watchedNote: "Of all possible lives, I'm rather fond of this one.",
  replay: 'Replay',
  next: 'Next',
  returnToStart: 'Return',
  readEndCard: 'Read the closing line',
  missing: 'This film is unavailable. The closing line remains.',
} as const

export const tubeFilms: readonly TubeFilm[] = [
  {
    id: '01-golfer',
    character: 'The Golfer',
    title: 'A Hole in One, Under Suspicious Circumstances',
    duration: '0:14',
    endCard: 'One good shot does not establish a precedent.',
    posterFile: 'bodzio/posters/01-golfer.webp',
    videoFile: 'bodzio-tube/01-golfer.mp4',
    posterAlt: 'The Golfer on a sunlit course.',
  },
  {
    id: '02-driver',
    character: 'The Driver',
    title: 'An Unreasonably Fast Scenic Route',
    duration: '0:12',
    endCard: 'The fastest line is rarely the straightest.',
    posterFile: 'bodzio/posters/02-driver.webp',
    videoFile: 'bodzio-tube/02-driver.mp4',
    posterAlt: 'The Driver on a scenic road.',
  },
  {
    id: '03-sailor',
    character: 'The Sailor',
    title: 'Motion to Leave the Mainland',
    duration: '0:12',
    endCard: 'A compass can give you a bearing, but not a purpose.',
    posterFile: 'bodzio/posters/03-sailor.webp',
    videoFile: 'bodzio-tube/03-sailor.mp4',
    posterAlt: 'The Sailor at sea.',
  },
  {
    id: '04-spartan',
    character: 'The Spartan',
    title: 'The Committee on Retreat Has Been Dissolved',
    duration: '0:12',
    endCard: 'Not everything worth defending can be won.',
    posterFile: 'bodzio/posters/04-spartan.webp',
    videoFile: 'bodzio-tube/04-spartan.mp4',
    posterAlt: 'The Spartan in bronze armour.',
  },
  {
    id: '05-tarnished',
    character: 'The Tarnished Soul',
    title: 'The Final Boss Has Exhausted All Remedies',
    duration: '0:11',
    endCard: 'Not every victory needs a witness.',
    posterFile: 'bodzio/posters/05-tarnished.webp',
    videoFile: 'bodzio-tube/05-tarnished.mp4',
    posterAlt: 'The Tarnished Soul after battle.',
  },
  {
    id: '06-bodzio',
    character: 'The Good, the Bad & Bodzio',
    title: 'Two Italians, One Lawyer, Zero Billable Hours',
    duration: '0:11',
    endCard: 'Some matters are best settled out of office.',
    posterFile: 'bodzio/posters/06-bodzio.webp',
    videoFile: 'bodzio-tube/06-bodzio.mp4',
    posterAlt: 'The Good, the Bad and Bodzio.',
  },
]
