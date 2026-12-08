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
  /** One line, practitioner voice: what she does in this area, not a tool list. */
  headline: string
  summary: string
  /** skillicons.dev id, simpleicons.org slug (drawn on a matching tile), or a /public path. */
  icon?: { skillicons?: string; simple?: string; src?: string }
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
    headline: 'Infrastructure as code on AWS, from accounts and networking to EKS.',
    summary: 'Cloud foundations and the services that run on them.',
    icon: { skillicons: 'aws' },
    tools: [
      { text: 'Terraform' },
      { text: 'CloudFormation' },
      { text: 'Amazon EKS' },
      { text: 'AWS Load Balancer Controller' },
      { text: 'Add the AWS services you use most', todo: true },
    ],
    whatIDo: [
      { text: 'Build and run AWS infrastructure as code with Terraform and CloudFormation' },
      { text: 'Add specifics, e.g. landing zones, networking, security', todo: true },
    ],
    tags: ['aws', 'eks', 'iam', 'terraform', 'cdk', 'cloudformation'],
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    headline: 'Production clusters on EKS, including moving ingress to Gateway API.',
    summary: 'Running and evolving production clusters.',
    icon: { skillicons: 'kubernetes' },
    tools: [
      { text: 'Amazon EKS' },
      { text: 'Gateway API' },
      { text: 'Docker' },
      { text: 'Ingress NGINX (migrated off)' },
      { text: 'Add more, e.g. Helm, Argo CD, Karpenter', todo: true },
    ],
    whatIDo: [
      { text: 'Migrated production ingress from Ingress NGINX to Gateway API on EKS' },
      { text: 'Add other cluster work you own', todo: true },
    ],
    tags: ['kubernetes', 'k8s', 'gateway-api', 'helm', 'docker', 'devops'],
  },
  {
    id: 'databricks',
    name: 'Databricks',
    headline: 'Data platforms on the lakehouse: pipelines, governance and access.',
    summary: 'Data platforms: lakehouse, pipelines and governance.',
    icon: { simple: 'databricks' },
    tools: [{ text: 'Add tools, e.g. Unity Catalog, Delta Lake, Workflows', todo: true }],
    whatIDo: [{ text: 'Describe your Databricks platform work', todo: true }],
    tags: ['databricks', 'spark', 'delta-lake', 'unity-catalog', 'data'],
  },
  {
    id: 'genai',
    name: 'Gen AI',
    headline: 'Agents built with Claude and AWS Bedrock, wired securely into real systems.',
    summary: 'Building agents and tool integrations that act on real systems.',
    icon: { simple: 'claude' },
    tools: [
      { text: 'Claude' },
      { text: 'AWS Bedrock' },
      { text: 'Add tools, e.g. Claude Code, MCP, Agent SDK', todo: true },
    ],
    whatIDo: [
      { text: 'Build AI agents with Claude' },
      { text: 'Add specifics: what the agents do, for whom', todo: true },
    ],
    tags: ['ai', 'genai', 'claude', 'bedrock', 'agents', 'mcp', 'llm', 'copilot-studio'],
  },
]

/** Items whose tags overlap the pillar's tags (case-insensitive), order preserved. */
export function evidenceFor<T extends { tags: string[] }>(pillar: Pillar, items: T[]): T[] {
  return matchTags(pillar.tags, items)
}
