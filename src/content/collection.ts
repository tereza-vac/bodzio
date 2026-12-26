export type TrackConfig = {
  id: string
  title: string
  subtitle: string
  mediaFile: string
  lyricsFile: string
}

export type CollectionContent = {
  siteName: string
  collectionName: string
  tagline: string
  edition: string
  credit: string
  nav: { href: string; label: string }[]
  heroCta: string
  record: {
    heading: string
    intro: string
    coverFile: string
    coverAlt: string
    tracks: TrackConfig[]
  }
  ministry: {
    heading: string
    gameTitle: string
    subtitle: string
    assumeOffice: string
    imageFile: string
    imageAlt: string
  }
  road: {
    heading: string
    motto: string
    translation: string
    posterFile: string
    posterAlt: string
    videoFile: string
    scoreFile: string
    epigraph: string
    epigraphSource: string
    epigraphTranslation: string
  }
  finePrint: {
    heading: string
    /**
     * Author-supplied personal note. Leave `supplied` false until the real
     * note is written. A UI reveal is not privacy — keep intimate text out
     * of any public host unless the author explicitly decides otherwise.
     */
    personalNote: {
      supplied: boolean
      paragraphs: string[]
    }
  }
  footer: {
    rights: string
    madeWith: string
    audience: string
  }
}

export const collection: CollectionContent = {
  siteName: 'ARS VIVENDI',
  collectionName: 'The Bodzio Collection',
  tagline: 'The serious business of living.',
  edition: 'Christmas edition · MMXXVI',
  credit: 'Artificial intelligence. Genuine intentions. Questionable use of resources.',
  nav: [
    { href: '#record', label: 'Record' },
    { href: '#ministry', label: 'Ministry' },
    { href: '#road', label: 'The Road' },
  ],
  heroCta: 'Explore the collection',
  record: {
    heading: 'The Record',
    intro: 'Three original recordings. No musicians were inconvenienced during production.',
    coverFile: 'record.png',
    coverAlt: 'Album artwork: a coastal road, cypress trees and a vintage car.',
    tracks: [
      {
        id: 'gentlemans-agreement',
        title: "A Gentleman's Agreement",
        subtitle: 'An adventure in good company.',
        mediaFile: 'a-gentlemans-agreement.mp3',
        lyricsFile: 'a-gentlemans-agreement.txt',
      },
      {
        id: 'unanimously-nothing',
        title: 'Unanimously Nothing',
        subtitle: 'A song of considerable national importance.',
        mediaFile: 'unanimously-nothing.mp3',
        lyricsFile: 'unanimously-nothing.txt',
      },
      {
        id: 'long-way-home',
        title: 'The Long Way Home',
        subtitle: 'A case for taking the scenic route.',
        mediaFile: 'the-long-way-home.mp3',
        lyricsFile: 'the-long-way-home.txt',
      },
    ],
  },
  ministry: {
    heading: 'The Ministry',
    gameTitle: 'A Matter of State',
    subtitle: 'A historically inaccurate simulation of perfectly accurate human behaviour.',
    assumeOffice: 'Assume office',
    imageFile: 'ministry.png',
    imageAlt: 'An empty cabinet room with a long table, leather chairs and afternoon light.',
  },
  road: {
    heading: 'The Road',
    motto: 'Aut viam inveniam aut faciam.',
    translation: 'I will either find a way or make one.',
    posterFile: 'road.png',
    posterAlt: 'A solitary traveller on a snowy mountain pass at sunset.',
    videoFile: 'the-road.mp4',
    scoreFile: 'the-road.mp3',
    epigraph: 'Omnia tempus habent.',
    epigraphSource: 'Ecclesiastes 3:1 (Vulgate)',
    epigraphTranslation: 'Everything has its time.',
  },
  finePrint: {
    heading: 'The Fine Print',
    personalNote: {
      supplied: false,
      paragraphs: [
        'Some things cannot be automated.',
        'Personal note to be added by the author.',
      ],
    },
  },
  footer: {
    rights: 'All rights reserved. All wrongs negotiable.',
    madeWith: 'Made with AI and unusually specific human intentions.',
    audience: 'Overengineered for an audience of one.',
  },
}
