export type Testimonial = {
  id: number
  quote: string
  name: string
  role: string
  company: string
}

// TODO: Replace with real testimonials from managers, clients, or colleagues.
export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      'Himanshu consistently delivers clean, maintainable TYPO3 code. His ownership of upgrade projects has saved us significant client time.',
    name: 'Manager',
    role: 'Engineering Lead',
    company: 'NITSAN Agency',
  },
  {
    id: 2,
    quote:
      'Reliable, detail-oriented, and a strong communicator. Picks up new APIs quickly and integrates them cleanly into existing systems.',
    name: 'Colleague',
    role: 'Senior Developer',
    company: 'NITSAN Agency',
  },
  {
    id: 3,
    quote:
      'Brilliant Beginner award winner who grew into Shining Star — speaks for the trajectory and impact on real client deliveries.',
    name: 'Team Lead',
    role: 'Project Manager',
    company: 'NITSAN Agency',
  },
]
