import type { Draftable } from '@/lib/drafts'

// The four things Christina is known for. /work renders these, and Home (F5)
// reuses the short form. Evidence is not listed here: it is pulled from writing
// and projects whose frontmatter `tags` overlap a pillar's `tags`.

export interface Item extends Draftable {
  text: string
}

export interface Pillar {
  id: string
  name: string
  summary: string
  tools: Item[]
  whatIDo: Item[]
  /** Lowercase frontmatter tags that count as evidence for this pillar. */
  tags: string[]
}

export const pillars: Pillar[] = [
  {
    id: 'aws',
    name: 'AWS',
    summary: 'Cloud foundations and the services that run on them.',
    tools: [
      { text: 'Amazon EKS' },
      { text: 'AWS Load Balancer Controller' },
      { text: 'Add the AWS services you use most', todo: true },
    ],
    whatIDo: [
      { text: 'Describe the AWS work you do, e.g. landing zones, networking, IaC', todo: true },
    ],
    tags: ['aws', 'eks', 'iam', 'terraform', 'cdk'],
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    summary: 'Running and evolving production clusters.',
    tools: [
      { text: 'Gateway API' },
      { text: 'Ingress NGINX (migrated off)' },
      { text: 'Add more, e.g. Helm, Argo CD, Karpenter', todo: true },
    ],
    whatIDo: [
      { text: 'Migrated production ingress from Ingress NGINX to Gateway API on EKS' },
      { text: 'Add other cluster work you own', todo: true },
    ],
    tags: ['kubernetes', 'k8s', 'gateway-api', 'helm', 'devops'],
  },
  {
    id: 'databricks',
    name: 'Databricks',
    summary: 'Data platforms: lakehouse, pipelines and governance.',
    tools: [{ text: 'Add tools, e.g. Unity Catalog, Delta Lake, Workflows', todo: true }],
    whatIDo: [{ text: 'Describe your Databricks platform work', todo: true }],
    tags: ['databricks', 'spark', 'delta-lake', 'unity-catalog', 'data'],
  },
  {
    id: 'ai',
    name: 'AI engineering with Claude',
    summary: 'Building agents and tool integrations that act on real systems.',
    tools: [
      { text: 'Claude' },
      { text: 'Add tools, e.g. Claude Code, MCP, Agent SDK', todo: true },
    ],
    whatIDo: [
      { text: 'Building AI agents with Claude' },
      { text: 'Add specifics: what the agents do, for whom', todo: true },
    ],
    tags: ['ai', 'claude', 'agents', 'mcp', 'llm', 'copilot-studio'],
  },
]

/** Items whose tags overlap the pillar's tags (case-insensitive), order preserved. */
export function evidenceFor<T extends { tags: string[] }>(pillar: Pillar, items: T[]): T[] {
  const wanted = new Set(pillar.tags)
  return items.filter(i => i.tags.some(t => wanted.has(t.toLowerCase())))
}
