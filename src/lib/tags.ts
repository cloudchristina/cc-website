/** Items with any tag in `wanted` (case-insensitive), order preserved. */
export function matchTags<T extends { tags: string[] }>(wanted: string[], items: T[]): T[] {
  const set = new Set(wanted.map(t => t.toLowerCase()))
  return items.filter(i => i.tags.some(t => set.has(t.toLowerCase())))
}
