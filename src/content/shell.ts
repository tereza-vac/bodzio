export type ShellTabId = 'tube' | 'doomgram' | 'record' | 'nastyhub' | 'claude' | 'chatgpt'

export type ShellTab = {
  id: ShellTabId
  hash: string
  label: string
  primary: boolean
}

export const shellTabs: readonly ShellTab[] = [
  { id: 'tube', hash: 'reel-life', label: 'BodzioTube', primary: true },
  { id: 'doomgram', hash: 'doomgram', label: 'Doomgram', primary: true },
  { id: 'record', hash: 'slopify', label: 'Slopify', primary: true },
  { id: 'nastyhub', hash: 'after-hours', label: 'NastyHub', primary: false },
  { id: 'claude', hash: 'claude', label: 'Claude', primary: false },
  { id: 'chatgpt', hash: 'chatgpt', label: 'ChatGPT', primary: false },
]

export const shellHashAliases: Record<string, ShellTabId> = {
  'reel-life': 'tube',
  doomgram: 'doomgram',
  lexagram: 'doomgram',
  record: 'record',
  slopify: 'record',
  'after-hours': 'nastyhub',
  claude: 'claude',
  chatgpt: 'chatgpt',
}

export function tabFromHash(hash: string): ShellTabId | null {
  const key = hash.replace(/^#/, '')
  return shellHashAliases[key] ?? null
}

export function hashForTab(tab: ShellTabId): string {
  return shellTabs.find((item) => item.id === tab)?.hash ?? 'reel-life'
}
