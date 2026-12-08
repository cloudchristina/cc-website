// Who Christina is, in one place. Home, About, the footer and page metadata
// read from here. Every fact below was supplied by Christina.
export const profile = {
  name: 'Christina Chen',
  handle: 'cloudchristina',
  role: 'AI Platform Engineer',
  position: 'Senior Cloud Consultant at Mantel',
  tagline: 'A lifelong learner & builder.',
  oneLiner: 'I build cloud platforms and agentic solutions on AWS, Kubernetes and Databricks.',
  links: {
    github: 'https://github.com/cloudchristina',
    linkedin: 'https://www.linkedin.com/in/christina-cloud/',
  },
  /** Short facts for the About "at a glance" list. */
  glance: [
    { label: 'Now', value: 'Senior Cloud Consultant at Mantel' },
    { label: 'Focus', value: 'AWS, Kubernetes, Databricks, Gen AI' },
    { label: 'Experience', value: '5 years DevOps and platform engineering' },
    { label: 'Before tech', value: '7 years Cardiac ICU registered nurse · 2 bachelor’s degrees' },
    { label: 'Community', value: 'Co-organiser, Cloud Native Melbourne (CNCF)' },
    { label: 'Outside work', value: 'Piano, chess, running' },
  ],
  /** Home shows the first `highlight` entries. */
  recognition: [
    { text: 'AWS Community Builder', highlight: true },
    { text: 'AWS Golden Jacket', highlight: true },
    { text: 'AWS All Builders Welcome Grant, re:Invent 2025 & 2026' },
    { text: 'Women In Digital 2026 finalist, Cloud and Infrastructure Excellence' },
    {
      text: 'Speaker, AWS Community Day Australia 2026',
      href: 'https://www.youtube.com/watch?v=tCiEQ5YB9wo',
      linkLabel: 'Watch',
    },
  ] as { text: string; highlight?: boolean; href?: string; linkLabel?: string }[],
}
