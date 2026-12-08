import { lifeSections, notesFor } from './life'

describe('life', () => {
  it('has philosophy, travel and personal growth in order', () => {
    expect(lifeSections.map(s => s.id)).toEqual(['philosophy', 'travel', 'growth'])
  })

  it('links notes to sections by tag', () => {
    const growth = lifeSections.find(s => s.id === 'growth')!
    const notes = [
      { slug: 'atomic-habits', tags: ['books', 'productivity'] },
      { slug: 'k8s', tags: ['kubernetes'] },
    ]
    expect(notesFor(growth, notes).map(n => n.slug)).toEqual(['atomic-habits'])
  })
})
