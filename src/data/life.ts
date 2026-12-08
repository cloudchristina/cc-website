import type { Draftable } from '@/lib/drafts'
import { matchTags } from '@/lib/tags'

// The /life page, section by section. Entries marked `todo` are placeholders:
// visible in `npm run dev`, removed in production. Replace them with your own.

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
      { title: 'Add a principle you live by', detail: 'One line on what it means to you', todo: true },
      { title: 'Add a thinker or idea that shaped you', todo: true },
    ],
    noteTags: ['philosophy', 'stoicism', 'ideas'],
  },
  {
    id: 'travel',
    name: 'Travel',
    intro: 'Places that changed how I see things.',
    entries: [
      { title: 'Add a place', detail: 'When you went, and what stayed with you', todo: true },
      { title: 'Add a place', detail: 'Optional: link a photo album with href', todo: true },
    ],
    noteTags: ['travel'],
  },
  {
    id: 'growth',
    name: 'Personal growth',
    intro: 'Habits, books and practice: the systems behind getting a little better each week.',
    entries: [
      { title: 'Add what you are working on now', detail: 'A habit, a skill, a goal', todo: true },
    ],
    noteTags: ['books', 'productivity', 'habits', 'growth', 'learning'],
  },
]

export function notesFor<T extends { tags: string[] }>(section: LifeSection, notes: T[]): T[] {
  return matchTags(section.noteTags, notes)
}
