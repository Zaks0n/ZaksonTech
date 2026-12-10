// GUESS: all copy in this file is placeholder until the owner confirms it.
// Section patterns follow common consultant-site practice: name the client's problems,
// show the process, explain ways to work together, and answer objections up front.

export const industries = ['Retail', 'Healthcare', 'Logistics', 'Professional services', 'Non-profits'];

export const pains = [
  { pain: 'IT is handled by whoever is least busy that day.', fix: 'One accountable partner who knows your setup.' },
  { pain: "You're not sure your backups would actually restore.", fix: 'Backups that are tested, documented and monitored.' },
  { pain: 'Cloud and software bills creep up every month.', fix: 'A licence and cost review with savings you can see.' },
  { pain: 'One phishing email could take the business offline.', fix: 'Practical security: MFA, patching and staff training.' },
  { pain: 'Nobody can explain your systems in plain English.', fix: 'Clear documentation and a roadmap you understand.' },
];

// Promises about how we work, not claims about past results.
export const stats = [
  { value: '30 min', label: 'free first consultation' },
  { value: '1 day', label: 'typical reply time' },
  { value: 'Fixed', label: 'price agreed before work starts' },
  { value: '6', label: 'IT services under one roof' },
];

export const steps = [
  { title: 'Free consultation', text: 'A 30-minute call about your goals, pain points and current setup.' },
  { title: 'IT health check', text: 'We review your systems and send a short report with clear priorities.' },
  { title: 'Plan and quote', text: 'A fixed-price proposal with scope and timeline. No surprises.' },
  { title: 'Deliver and support', text: 'We do the work, document everything and stay on hand afterwards.' },
];

export const engagements = [
  {
    name: 'Projects',
    bestFor: 'A defined piece of work, such as a cloud move or a security baseline.',
    includes: ['Free consultation and scoping', 'Fixed scope and timeline', 'Handover documentation'],
    pricing: 'Fixed quote after a free consultation',
    cta: 'Discuss a project',
  },
  {
    name: 'Managed IT',
    bestFor: 'Teams that want day-to-day IT handled and kept secure.',
    includes: ['Helpdesk for your whole team', 'Monitoring, patching and backups', 'Quarterly IT review'],
    pricing: 'Monthly plan, priced per user',
    cta: 'Get a managed IT quote',
    featured: true,
  },
  {
    name: 'Advisory',
    bestFor: 'Leaders who need senior IT advice without a full-time hire.',
    includes: ['Fractional CTO or IT lead', 'Roadmaps and budgets', 'Vendor and contract reviews'],
    pricing: 'Monthly retainer or day rate',
    cta: 'Book an advisory call',
  },
];

export const faqs = [
  {
    q: 'Do you work with businesses our size?',
    a: "Yes. We mainly work with organisations of 5 to 250 people that don't have, or don't want, a large in-house IT team.",
  },
  {
    q: 'Can you work alongside our existing IT provider or staff?',
    a: 'Yes. We can take on specific projects, give a second opinion, or support your in-house person so they are not on their own.',
  },
  {
    q: 'Do you only do projects, or ongoing support too?',
    a: 'Both. Many clients start with a single project and move to a monthly managed IT plan once things are in good shape.',
  },
  {
    q: 'How does pricing work?',
    a: 'Every engagement starts with a free consultation. Projects get a fixed quote and ongoing support is a monthly plan, so you know the cost before any work starts.',
  },
  {
    q: 'Do you work remotely or on site?',
    a: 'Most work is done remotely, which keeps costs down. We come on site when a project needs it.',
  },
];

export const beliefs = [
  { title: 'Simple beats clever', text: 'The best setup is the one your team can use and we can explain in a sentence.' },
  { title: 'Security is a habit', text: 'No product makes you safe on its own. Good defaults, updates and training do.' },
  { title: 'You own your systems', text: 'Your data, accounts and documentation stay yours. No lock-in, ever.' },
  { title: 'Plain English, always', text: 'If we cannot explain a recommendation clearly, we should not be making it.' },
];

export const testimonial = {
  quote: 'Placeholder: a short quote from a client about the difference you made goes here, ideally with a specific result.',
  name: 'Client name',
  role: 'Role, Company',
};
