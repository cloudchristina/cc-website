/**
 * Placeholder entries ("drafts") let the site be scaffolded without inventing
 * anything about Christina. Anything marked `todo: true` renders with a dashed
 * "placeholder" frame in `npm run dev` and is removed entirely in production.
 */
export interface Draftable {
  todo?: boolean
}

export const showDrafts = process.env.NODE_ENV !== 'production'

export function visible<T extends Draftable>(items: T[], includeDrafts = showDrafts): T[] {
  return includeDrafts ? items : items.filter(i => !i.todo)
}

export function isVisible(item: Draftable | undefined, includeDrafts = showDrafts): boolean {
  return !!item && (includeDrafts || !item.todo)
}
