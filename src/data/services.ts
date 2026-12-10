// GUESS: placeholder service lines until the real offering is confirmed.
// `icon` is a name from src/components/Icon.astro.
export const services = [
  {
    slug: 'it-strategy',
    icon: 'compass',
    title: 'IT strategy & advisory',
    summary: 'Technology roadmaps, budgeting and vendor selection aligned with business goals.',
    outcome: 'A clear plan for the next two years',
    points: ['IT audits and roadmaps', 'Vendor and licence review', 'Fractional CTO / IT lead'],
  },
  {
    slug: 'cloud',
    icon: 'cloud',
    title: 'Cloud & infrastructure',
    summary: 'Move to and run on Microsoft 365, Azure, AWS or Google Cloud without surprises.',
    outcome: 'Work from anywhere, safely',
    points: ['Cloud migration', 'Cost optimisation', 'Backup and disaster recovery'],
  },
  {
    slug: 'cybersecurity',
    icon: 'shield',
    title: 'Cybersecurity',
    summary: 'Practical security baselines, assessments and staff awareness for small teams.',
    outcome: 'Fewer risks, and a plan if something goes wrong',
    points: ['Security assessments', 'Identity and device hardening', 'Incident response planning'],
  },
  {
    slug: 'managed-it',
    icon: 'lifebuoy',
    title: 'Managed IT support',
    summary: 'Proactive monitoring and helpdesk so your team can focus on their work.',
    outcome: 'Problems fixed fast, often before you notice',
    points: ['Helpdesk and onboarding', 'Patching and monitoring', 'Asset management'],
  },
  {
    slug: 'software',
    icon: 'code',
    title: 'Software & automation',
    summary: 'Custom web apps, integrations and workflow automation that remove manual work.',
    outcome: 'Less retyping, fewer errors',
    points: ['Web applications', 'API integrations', 'Process automation'],
  },
  {
    slug: 'data',
    icon: 'chart',
    title: 'Data & reporting',
    summary: 'Dashboards and data pipelines that turn scattered spreadsheets into decisions.',
    outcome: 'Numbers you trust, in one place',
    points: ['Dashboards', 'Data warehousing', 'Reporting automation'],
  },
];
