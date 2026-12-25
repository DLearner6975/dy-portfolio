import { createIsomorphicFn } from '@tanstack/react-start'
import { getRequestUrl } from '@tanstack/react-start/server'

export const SITE_URL = 'https://doran-yilla.netlify.app'
export const OG_IMAGE_PATH = '/og-image.png'
export const OG_IMAGE_ALT =
  'Doran Yilla — Full-Stack Software Engineer portfolio'

const getCurrentUrl = createIsomorphicFn()
  .server(() => {
    try {
      return getRequestUrl({ xForwardedHost: true, xForwardedProto: true })
    } catch {
      return new URL(SITE_URL)
    }
  })
  .client(() => new URL(window.location.href))

export function getSiteOrigin() {
  return getCurrentUrl().origin
}

export function getOgImageUrl() {
  return `${getSiteOrigin()}${OG_IMAGE_PATH}`
}

export function getOgPageUrl() {
  const url = getCurrentUrl()
  return `${url.origin}${url.pathname}`
}
