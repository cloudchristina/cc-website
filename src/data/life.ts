import type { Draftable } from '@/lib/drafts'
import { matchTags } from '@/lib/tags'

// The /life page, section by section. Add entries to a section's `entries`.

export interface LifeEntry extends Draftable {
  title: string
  detail?: string
  /** Optional link out, e.g. a photo album or a blog post. */
  href?: string
}

export interface LifeSection {
  id: string
  name: string
  intro: string
  entries: LifeEntry[]
  /** Notes (content/notes) whose tags match are listed under the section. */
  noteTags: string[]
}

export const lifeSections: LifeSection[] = [
  {
    id: 'philosophy',
    name: 'Philosophy',
    intro: 'The ideas I keep coming back to, at work and outside it.',
    entries: [
      { title: 'Keep making things better', detail: 'Once something works, improve it.' },
    ],
    noteTags: ['philosophy', 'stoicism', 'ideas'],
  },
  {
    id: 'travel',
    name: 'Travel',
    intro: 'Places that changed how I see things.',
    entries: [],
    noteTags: ['travel'],
  },
  {
    id: 'growth',
    name: 'Personal growth',
    intro: 'Habits, books and practice: the systems behind getting a little better each week.',
    entries: [],
    noteTags: ['books', 'productivity', 'habits', 'growth', 'learning'],
  },
]

export function notesFor<T extends { tags: string[] }>(section: LifeSection, notes: T[]): T[] {
  return matchTags(section.noteTags, notes)
}
