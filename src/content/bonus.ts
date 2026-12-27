export type NastyCard = {
  id: string
  title: string
  punchline: string
  position: string
  label: string
}

export const nastyCopy = {
  heading: 'NastyHub',
  subtitle: 'For highly specialised interests.',
  footer: 'All scenes are fictional. All objections are premature.',
} as const

export const nastyCards: readonly NastyCard[] = [
  {
    id: 'mermaids',
    title: 'Two Mermaids, One Jurisdiction',
    punchline: 'A matter for the admiralty court.',
    position: '0% 0%',
    label: 'Two mermaids in a shared jurisdiction.',
  },
  {
    id: 'elf-ranger',
    title: 'Elf and Ranger: Rods, Reels & Reasonable Doubt',
    punchline: 'Strictly catch and release.',
    position: '100% 0%',
    label: 'An elf and a ranger fishing.',
  },
  {
    id: 'sorceress',
    title: 'Sorceress Takes the Waters',
    punchline: 'Uninterrupted wellness. Viewer discretion advised.',
    position: '0% 100%',
    label: 'A sorceress taking the waters.',
  },
  {
    id: 'lady-counsel',
    title: 'Lady Counsel Handles a Very Thick Brief',
    punchline: 'All 427 pages. No redactions.',
    position: '100% 100%',
    label: 'Lady counsel opening a very thick brief.',
  },
]

export const counselCopy = {
  question: 'Can I optimise my leisure time?',
  claudeHeading: 'Claude',
  claudeAnswer:
    'Possibly. Though optimising leisure to the point where it ceases to be leisurely may be counterproductive.',
  chatgptHeading: 'ChatGPT',
  chatgptAnswer:
    'Absolutely! Here is a seven-step plan for making fewer plans. Step one: disregard this plan.',
  returnCta: 'Return to your own judgment',
} as const
