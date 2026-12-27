import { GIFT_STORAGE_KEY, giftDeepLinks } from '../content/gift'

export function wasGiftOpened(): boolean {
  try {
    return localStorage.getItem(GIFT_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function markGiftOpened(): void {
  try {
    localStorage.setItem(GIFT_STORAGE_KEY, '1')
  } catch {
    // Storage can be unavailable; the visit still continues.
  }
}

export function shouldForceGiftReplay(): boolean {
  try {
    return new URLSearchParams(window.location.search).get('gift') === '1'
  } catch {
    return false
  }
}

export function hasHonouredDeepLink(): boolean {
  const hash = window.location.hash.replace(/^#/, '')
  return giftDeepLinks.has(hash)
}

export function clearGiftQueryParam(): void {
  try {
    const url = new URL(window.location.href)
    if (!url.searchParams.has('gift')) {
      return
    }
    url.searchParams.delete('gift')
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
  } catch {
    // Ignore malformed URLs.
  }
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
