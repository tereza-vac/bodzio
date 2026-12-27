import manifest from 'virtual:public-manifest'

function publicUrl(folder: string, filename: string): string {
  return `${import.meta.env.BASE_URL}${folder}/${filename}`
}

function hasFile(list: string[], filename: string): boolean {
  return list.includes(filename)
}

export function getImageUrl(filename: string): string | null {
  return hasFile(manifest.images, filename) ? publicUrl('assets', filename) : null
}

export function getAssetUrl(filename: string): string | null {
  return getImageUrl(filename)
}

export function getMediaUrl(filename: string): string | null {
  return hasFile(manifest.media, filename) ? publicUrl('media', filename) : null
}

export function hasLyricsFile(filename: string): boolean {
  return hasFile(manifest.lyrics, filename)
}

export async function loadLyrics(filename: string): Promise<string | null> {
  if (!hasLyricsFile(filename)) {
    return null
  }

  const response = await fetch(publicUrl('lyrics', filename))
  if (!response.ok) {
    return null
  }

  const text = await response.text()
  return text.trim().length > 0 ? text : null
}

export function listDiscoveredAssets(): {
  images: string[]
  media: string[]
  lyrics: string[]
} {
  return {
    images: [...manifest.images],
    media: [...manifest.media],
    lyrics: [...manifest.lyrics],
  }
}
