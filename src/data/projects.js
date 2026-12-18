import learnsyPreview from '../assets/projects/learnsy-academy.png';
import makemytripPreview from '../assets/projects/makemytrip.png';
import nikePreview from '../assets/projects/nike-store.png';
import portfolioPreview from '../assets/projects/portfolio-site.png';

export const projects = [
  {
    id: 'learnsy-academy',
    title: 'Learnsy Academy',
    filter: 'Frontend',
    description:
      'AI-powered education and career-guidance platform helping students grow with CV analysis, skill assessments, personalized career recommendations, and roadmaps.',
    tech: ['React', 'Tailwind CSS', 'JavaScript', 'HTML/CSS'],
    image: learnsyPreview,
    liveUrl: 'https://learnsyacademy.com/home',
  },
  {
    id: 'nike-product-store',
    title: 'Nike Product Store',
    filter: 'Frontend',
    description:
      'Interactive sneaker storefront built with React and Vite featuring colorway switching, size selection, and responsive product layouts.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
    image: nikePreview,
    liveUrl: 'https://nike-product-store.vercel.app/',
  },
  {
    id: 'developer-portfolio',
    title: 'Personal Portfolio Website',
    filter: 'Frontend',
    description:
      'Modern, responsive developer portfolio built with React, Vite, and Tailwind CSS featuring dark/light theming and direct PDF resume viewing.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
    image: portfolioPreview,
    liveUrl: 'https://rahulteli-portfolio.vercel.app/',
  },
  {
    id: 'makemytrip-travel-website',
    title: 'MakeMyTrip (Responsive Travel Website)',
    filter: 'Frontend',
    description:
      'Responsive travel booking UI inspired by MakeMyTrip with destination search, flight/hotel cards, and adaptive layouts.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
    image: makemytripPreview,
    liveUrl: 'https://make-my-trip1.netlify.app/',
  },
];
