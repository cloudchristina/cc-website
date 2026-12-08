import { visible, isVisible } from './drafts'

const items = [{ id: 1 }, { id: 2, todo: true }, { id: 3, todo: false }]

describe('drafts', () => {
  it('drops todo items when drafts are hidden (production)', () => {
    expect(visible(items, false).map(i => i.id)).toEqual([1, 3])
  })
  it('keeps todo items when drafts are shown (dev)', () => {
    expect(visible(items, true)).toHaveLength(3)
  })
  it('isVisible handles undefined and todo', () => {
    expect(isVisible(undefined, true)).toBe(false)
    expect(isVisible({ todo: true }, false)).toBe(false)
    expect(isVisible({ todo: true }, true)).toBe(true)
    expect(isVisible({}, false)).toBe(true)
  })
})
