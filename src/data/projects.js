import learnsyPreview from '../assets/projects/learnsy-preview.svg';
import makemytripPreview from '../assets/projects/makemytrip-preview.svg';
import nikePreview from '../assets/projects/nike-store-preview.svg';
import nlpResumePreview from '../assets/projects/nlp-resume-preview.svg';
import portfolioPreview from '../assets/projects/portfolio-preview.svg';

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
    repoUrl: '', // Company project — source code is private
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
    repoUrl: 'https://github.com/rahulteli16/Shoes-project',
  },
  {
    id: 'developer-portfolio',
    title: 'Personal Portfolio Website',
    filter: 'Frontend',
    description:
      'Modern, responsive developer portfolio built with React, Vite, and Tailwind CSS featuring dark/light theming, interactive filters, and direct Google Drive resume preview.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
    image: portfolioPreview,
    liveUrl: '', // Add your deployed portfolio URL here
    repoUrl: '', // Add your GitHub portfolio repository URL here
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
    repoUrl: 'https://github.com/rahulteli16/Shoes-project',
  },
  {
    id: 'resume-categorization-nlp',
    title: 'Resume Categorization using NLP',
    filter: 'AI / ML',
    description:
      'Automated resume domain classifier built with Python, TF-IDF vectorization, and Scikit-learn ML models.',
    tech: ['Python', 'NLP', 'Scikit-learn', 'Pandas', 'NLTK'],
    image: nlpResumePreview,
    liveUrl: 'https://resume-categories.streamlit.app/',
    repoUrl: 'https://github.com/rahulteli16/Shoes-project',
  },
];
