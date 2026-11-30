/**
 * Single source of truth for site identity and chrome.
 * Nothing in the components hardcodes a name, URL or nav item.
 */

import { basePath } from './lib/site';

const city = 'Los Angeles, California';

export const site = {
  name: 'Michael Bishai',
  role: 'Engineer',
  description:
    'Michael Bishai, interdisciplinary engineer in Los Angeles. Founder of wpm design; hardware, firmware, fabrication and assistive-technology research.',
  /** The place, as a document states it. */
  city,
  /** The footer's chrome: the place plus the timezone a reader may be writing across. */
  location: `${city} · PST`,
  /** Absolute origin, used for canonical URLs and Open Graph tags. */
  url: 'https://cdnmonitor.github.io/',
  email: 'michael@wpm.design',
} as const;

/** Fixed links in the top bar. Each collection has its own index route. */
export const primary = [
  { label: 'Projects', href: basePath('/projects/') },
  { label: 'Skills', href: basePath('/skills/') },
  { label: 'Experience', href: basePath('/experience/') },
  { label: 'Resume', href: basePath('/resume/') },
  { label: 'Contact', href: basePath('/contact/') },
] as const;

/** Rendered in the footer. */
export const socials = [
  { label: 'Resume', href: basePath('/resume/') },
  { label: 'GitHub', href: 'https://github.com/cdnmonitor' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/michael-bishai-4b1a44195/' },
  { label: 'wpm.design', href: 'https://wpm.design/' },
] as const;
