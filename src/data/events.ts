import { TechEvent } from '@/types';

export const events: TechEvent[] = [
  {
    id: 'hack-the-future-2026',
    title: 'Hack the Future 2026',
    type: 'Hackathon',
    date: 'July 15-17, 2026',
    time: '9:00 AM - 6:00 PM',
    location: 'CodeXtreme Hub, Lagos',
    description: 'A 48-hour hackathon focused on building sustainable tech solutions for African communities.',
    image: 'https://picsum.photos/seed/tech-hackathon/800/600',
    status: 'Upcoming'
  },
  {
    id: 'ai-for-beginners-workshop',
    title: 'AI for Beginners Workshop',
    type: 'Workshop',
    date: 'May 5, 2026',
    time: '10:00 AM - 2:00 PM',
    location: 'Online (Zoom)',
    description: 'A hands-on introduction to using AI tools for productivity and basic automation.',
    image: 'https://picsum.photos/seed/ai-robotics/800/600',
    status: 'Published'
  },
  {
    id: 'tech-career-seminar',
    title: 'Navigating Your Tech Career',
    type: 'Seminar',
    date: 'June 12, 2026',
    time: '4:00 PM - 6:00 PM',
    location: 'CodeXtreme Hub, Lagos',
    description: 'Industry experts share insights on how to land your first tech job and grow in the industry.',
    image: 'https://picsum.photos/seed/tech-career-office/800/600',
    status: 'Published'
  }
];
