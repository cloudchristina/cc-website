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
  icon?: { skillicons?: string; brand?: 'claude'; src?: string }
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
    ],
    whatIDo: [
      { text: 'Design and build AWS platforms as code' },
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
    ],
    whatIDo: [
      { text: 'Manage entire production clusters, end to end' },
    ],
    tags: ['kubernetes', 'k8s', 'gateway-api', 'helm', 'docker', 'devops'],
  },
  {
    id: 'databricks',
    name: 'Databricks',
    headline: 'Platform admin and Gen AI on Databricks.',
    summary: 'Platform admin and Gen AI on Databricks.',
    icon: { src: '/icons/databricks.png' },
    tools: [],
    whatIDo: [
      { text: 'Administer the Databricks platform' },
      { text: 'Build Gen AI solutions on Databricks' },
    ],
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
    ],
    whatIDo: [
      { text: 'Build agentic solutions' },
    ],
    tags: ['ai', 'genai', 'claude', 'bedrock', 'agents', 'mcp', 'llm', 'copilot-studio'],
  },
]

/** Items whose tags overlap the pillar's tags (case-insensitive), order preserved. */
export function evidenceFor<T extends { tags: string[] }>(pillar: Pillar, items: T[]): T[] {
  return matchTags(pillar.tags, items)
}
