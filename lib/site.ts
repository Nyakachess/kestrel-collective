import { appUrl } from './app'

// The landing site's own public address: the canonical tag, the sitemap and the link-preview
// tags are all built from it.
export const SITE_URL = 'https://kestrelcollective.tech'

// The evidence record the hero links to as its worked example. It must be a real issued award on
// the platform, so the serial is set here and nowhere else: change it without touching the component.
export const EXAMPLE_RECORD_URL = appUrl('/verify/KES-2026-0001')
