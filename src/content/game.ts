export type StatKey = 'treasury' | 'credibility' | 'sanity'

export type StatDelta = readonly [treasury: number, credibility: number, sanity: number]

export type GameChoice = {
  id: string
  label: string
  delta: StatDelta
  response: string
}

export type GameTurn = {
  id: string
  title: string
  chapter: string
  brief: string
  imageFile: string
  imageAlt: string
  point: readonly [number, number]
  choices: readonly [GameChoice, GameChoice, GameChoice]
}

export type GameEnding = {
  stat: StatKey
  title: string
  sentence: string
}

export const STARTING_STATS = {
  treasury: 50,
  credibility: 50,
  sanity: 50,
} as const

export const STAT_LABELS: Record<StatKey, string> = {
  treasury: 'Treasury',
  credibility: 'Credibility',
  sanity: 'Sanity',
}

export const gameTurns: readonly GameTurn[] = [
  {
    id: 'economy',
    title: 'The Ministry of Economy',
    chapter: 'Economy',
    imageFile: 'bodzio/ministry/01-economy.webp',
    imageAlt: 'Coins, scales and expenditure papers on a cabinet table',
    point: [16, 38],
    brief:
      'The Ministry has requested two million pounds to investigate why government expenditure is so high.',
    choices: [
      {
        id: 'approve',
        label: 'Approve the investigation.',
        delta: [-15, 10, -5],
        response:
          'A prudent investment, Minister. We shall require a further study to quantify the savings.',
      },
      {
        id: 'investigate',
        label: 'Investigate the investigation.',
        delta: [-8, 6, -10],
        response: 'Excellent. The feasibility committee is delighted to have a feasibility committee.',
      },
      {
        id: 'decline',
        label: 'Decline.',
        delta: [12, -6, 8],
        response: 'Of course. Shall I budget for the commission explaining why?',
      },
    ],
  },
  {
    id: 'history',
    title: 'The Historical Commission',
    chapter: 'Borders',
    imageFile: 'bodzio/ministry/02-borders.webp',
    imageAlt: 'Two officials disputing a boundary on an antique atlas',
    point: [50, 18],
    brief:
      'A new border has been proposed. Both sides insist it is historically correct, although they cite different centuries.',
    choices: [
      {
        id: 'archives',
        label: 'Consult the archives.',
        delta: [-4, 10, -5],
        response: 'We have established that history is quite extensive.',
      },
      {
        id: 'legal',
        label: 'Refer it to the legal advisers.',
        delta: [-8, 8, -4],
        response: "We've found six precedents and seven interpretations.",
      },
      {
        id: 'map',
        label: 'Leave the map as it is.',
        delta: [6, -4, 9],
        response: 'A most unusual use of cartography.',
      },
    ],
  },
  {
    id: 'ai',
    title: 'The National AI Strategy',
    chapter: 'AI Strategy',
    imageFile: 'bodzio/ministry/03-ai.webp',
    imageAlt: 'A modern computer surrounded by an enormous stack of paper files',
    point: [50, 46],
    brief:
      'The new intelligent system has recommended replacing all unnecessary procedures. Its own procurement process runs to 740 pages.',
    choices: [
      {
        id: 'audit',
        label: 'Commission an independent audit.',
        delta: [-12, 8, -6],
        response: 'The system has volunteered to evaluate its own independence.',
      },
      {
        id: 'automate',
        label: 'Automate the paperwork.',
        delta: [8, 3, -8],
        response: 'The forms will now be rejected at unprecedented speed.',
      },
      {
        id: 'human',
        label: 'Ask a human what is actually needed.',
        delta: [5, -5, 12],
        response: 'A manual intervention. We shall describe it as an innovation.',
      },
    ],
  },
  {
    id: 'reception',
    title: 'The Diplomatic Reception',
    chapter: 'Diplomacy',
    imageFile: 'bodzio/ministry/04-diplomacy.webp',
    imageAlt: 'Cognac served at a formal state reception',
    point: [85, 39],
    brief:
      'The protocol office asks whether a distinguished guest should be served VSOP or XO. An emergency position paper is ready.',
    choices: [
      {
        id: 'xo',
        label: 'Serve the XO.',
        delta: [-5, 8, 4],
        response: 'At last, a question with a mature answer.',
      },
      {
        id: 'opinions',
        label: 'Obtain three competing opinions.',
        delta: [-4, 5, -7],
        response: 'The committee would appreciate a second tasting.',
      },
      {
        id: 'guest',
        label: 'Ask the guest.',
        delta: [4, 2, 8],
        response: 'A novel precedent: consultation with the interested party.',
      },
    ],
  },
  {
    id: 'final',
    title: 'The Final Turn',
    chapter: 'Adjournment',
    imageFile: 'bodzio/ministry/05-adjournment.webp',
    imageAlt: 'An empty meeting table and open door in warm evening light',
    point: [76, 75],
    brief:
      'The country is still here. The cabinet wishes to schedule an extraordinary meeting on the proper use of the remaining evening.',
    choices: [
      {
        id: 'meeting',
        label: 'Call the meeting.',
        delta: [-8, 8, -10],
        response: 'The evening will be saved, subject to availability.',
      },
      {
        id: 'committee',
        label: 'Delegate the decision to a committee.',
        delta: [-5, 4, -5],
        response: 'Our descendants will thank us for the minutes.',
      },
      {
        id: 'adjourn',
        label: 'Adjourn.',
        delta: [3, 3, 12],
        response: 'Noted. For once, the matter has been resolved.',
      },
    ],
  },
]

export const gameEndings: readonly GameEnding[] = [
  {
    stat: 'treasury',
    title: 'The Chancellor of Prudence',
    sentence: 'The Treasury is intact. Unfortunately, this may encourage further initiatives.',
  },
  {
    stat: 'credibility',
    title: 'The Distinguished Statesman',
    sentence: 'Your reputation is impeccable. The minutes will reflect this.',
  },
  {
    stat: 'sanity',
    title: 'The Sovereign of Common Sense',
    sentence: 'An unusual administration: you remembered that the evening was yours.',
  },
]

export const FINAL_LINE = 'The Cabinet stands adjourned.'
export const FINAL_THOUGHT =
  'The art of government is knowing what to control. The art of living is knowing what not to.'

export function resolveEnding(stats: Record<StatKey, number>): GameEnding {
  const order: StatKey[] = ['sanity', 'credibility', 'treasury']
  let winner: StatKey = 'sanity'
  let best = Number.NEGATIVE_INFINITY

  for (const key of order) {
    if (stats[key] > best) {
      best = stats[key]
      winner = key
    }
  }

  const ending = gameEndings.find((item) => item.stat === winner)
  if (!ending) {
    throw new Error(`Missing ending for ${winner}`)
  }
  return ending
}
