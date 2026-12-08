import type { Draftable } from '@/lib/drafts'
import { matchTags } from '@/lib/tags'

// The four areas Christina specialises in. /tech renders the full form and
// Home renders the short form (headline + top tools), so both stay in sync.
// Evidence is not listed here: it is pulled from writing and projects whose
// frontmatter `tags` overlap a pillar's `tags`.

export interface Item extends Draftable {
  text: string
}

export interface Pillar {
  id: string
  name: string
  /** Home card line: short, broad and confident. Not a list of specifics. */
  headline: string
  summary: string
  /** skillicons.dev id, an inline brand logo (src/components/BrandIcon.tsx), or a /public path. */
  icon?: { skillicons?: string; brand?: 'databricks' | 'claude'; src?: string }
  /** First entries are the ones Home shows, so put the strongest first. */
  tools: Item[]
  whatIDo: Item[]
  /** Lowercase frontmatter tags that count as evidence for this pillar. */
  tags: string[]
}

export const pillars: Pillar[] = [
  {
    id: 'aws',
    name: 'AWS',
    headline: 'AWS Community Builder · AWS Golden Jacket',
    summary: 'AWS Community Builder and AWS Golden Jacket recipient. Cloud foundations, built as code.',
    icon: { skillicons: 'aws' },
    tools: [
      { text: 'Terraform' },
      { text: 'CloudFormation' },
      { text: 'Amazon EKS' },
      { text: 'AWS Load Balancer Controller' },
      { text: 'Add the AWS services you use most', todo: true },
    ],
    whatIDo: [
      { text: 'Design and build AWS platforms as code' },
      { text: 'Add specifics, e.g. landing zones, networking, security', todo: true },
    ],
    tags: ['aws', 'eks', 'iam', 'terraform', 'cdk', 'cloudformation'],
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    headline: 'Manage entire clusters, end to end.',
    summary: 'Manage entire clusters, end to end.',
    icon: { skillicons: 'kubernetes' },
    tools: [
      { text: 'Amazon EKS' },
      { text: 'Gateway API' },
      { text: 'Docker' },
      { text: 'Ingress NGINX (migrated off)' },
      { text: 'Add more, e.g. Helm, Argo CD, Karpenter', todo: true },
    ],
    whatIDo: [
      { text: 'Manage entire production clusters, end to end' },
      { text: 'Add other cluster work you own', todo: true },
    ],
    tags: ['kubernetes', 'k8s', 'gateway-api', 'helm', 'docker', 'devops'],
  },
  {
    id: 'databricks',
    name: 'Databricks',
    headline: 'Data platforms on the lakehouse.',
    summary: 'Data platforms on the lakehouse.',
    icon: { brand: 'databricks' },
    tools: [{ text: 'Add tools, e.g. Unity Catalog, Delta Lake, Workflows', todo: true }],
    whatIDo: [{ text: 'Describe your Databricks platform work', todo: true }],
    tags: ['databricks', 'spark', 'delta-lake', 'unity-catalog', 'data'],
  },
  {
    id: 'genai',
    name: 'Gen AI',
    headline: 'Agentic solutions with Claude, Codex and more.',
    summary: 'Agentic solutions with Claude, Codex and more.',
    icon: { brand: 'claude' },
    tools: [
      { text: 'Claude' },
      { text: 'Codex' },
      { text: 'AWS Bedrock' },
      { text: 'Add tools, e.g. Claude Code, MCP, Agent SDK', todo: true },
    ],
    whatIDo: [
      { text: 'Build agentic solutions' },
      { text: 'Add specifics: what the agents do, for whom', todo: true },
    ],
    tags: ['ai', 'genai', 'claude', 'bedrock', 'agents', 'mcp', 'llm', 'copilot-studio'],
  },
]

/** Items whose tags overlap the pillar's tags (case-insensitive), order preserved. */
export function evidenceFor<T extends { tags: string[] }>(pillar: Pillar, items: T[]): T[] {
  return matchTags(pillar.tags, items)
}
