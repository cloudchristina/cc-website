import { pillars, evidenceFor } from './skills'

describe('skills', () => {
  it('has the four pillars in order', () => {
    expect(pillars.map(p => p.id)).toEqual(['aws', 'kubernetes', 'databricks', 'genai'])
  })

  it('matches evidence by tag, case-insensitively', () => {
    const k8s = pillars.find(p => p.id === 'kubernetes')!
    const items = [
      { slug: 'a', tags: ['Kubernetes'] },
      { slug: 'b', tags: ['piano'] },
      { slug: 'c', tags: ['eks', 'gateway-api'] },
    ]
    expect(evidenceFor(k8s, items).map(i => i.slug)).toEqual(['a', 'c'])
  })

  it('pillar tags are lowercase so matching works', () => {
    for (const p of pillars) expect(p.tags).toEqual(p.tags.map(t => t.toLowerCase()))
  })
})
