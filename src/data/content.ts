// ─────────────────────────────────────────────────────
// Your personal info — edit this file to update the site.
// ─────────────────────────────────────────────────────

export const personalInfo = {
  name: 'Gonçalo Pereira',
  firstName: 'Gonçalo',
  lastName: 'Pereira',
  title: 'Full-Stack Developer',
  taglines: [
    'Full-Stack Developer',
    'AI Engineer',
    'TypeScript + Python Dev',
    'Builder of Things',
    'Java + Quarkus Dev',
  ],
  bio: [
    "Hi! I'm a full-stack developer at VOID Software, building",
    'products that combine great UX with intelligent backends.',
    '',
    'I work across the entire stack — React + TypeScript on the',
    'frontend, FastAPI + Python on the backend, and increasingly',
    'in the AI/ML space with LLMs, RAG pipelines, and agents.',
    '',
    'I enjoy CodeCrafters challenges, building developer tools,',
    'and shipping side projects that scratch my own itches.',
  ],
  location: 'Portugal',
  email: 'goncalocp6@gmail.com',
  github: 'https://github.com/goncalopereira13k',
  // TODO: update with your real LinkedIn URL
  linkedin: 'https://linkedin.com/in/goncalopereira',
  available: true,
}

export const skills = {
  languages: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'],
  frameworks: ['React', 'React Native', 'Quarkus', 'FastAPI', 'LangChain', 'Tailwind CSS'],
  tools: ['Vitest', 'Jest', 'Docker', 'PostgreSQL', 'pgvector', 'Redis', 'Git', 'Bun'],
  currently_learning: ['RAG architectures', 'AI Agents', 'Rust'],
}

export const experience = [
  {
    hash: 'f3a1b2c',
    date: '2025-09',
    company: 'VOID Software',
    role: 'Full-Stack Developer',
    type: 'HEAD -> main',
    description:
      'Full-stack development across web and mobile at VOID Software. ' +
      'On the frontend: React, TypeScript, React Native, and Bootstrap 3. ' +
      'On the backend: Java with Quarkus and Qute templates. ' +
      'Also covered QA — writing and maintaining tests with Vitest and Jest.',
    tags: ['React', 'TypeScript', 'React Native', 'Java', 'Quarkus', 'Vitest', 'Jest'],
  },
]

export const projects = [
  {
    name: 'racetrackanalytics',
    description:
      'Road, trail, and ultramarathon race planner and analytics platform. Helps endurance athletes analyse performance and plan upcoming events across all running disciplines.',
    language: 'TypeScript',
    languageColor: '#3178c6',
    stars: 0,
    github: 'https://github.com/goncalopereira13k',
    demo: 'https://racetrackanalytics.com',
    tags: ['TypeScript', 'React'],
  },
  {
    name: 'Claudius',
    description:
      'AI-powered personal training coach. Syncs Garmin and Strava data, then lets you chat with Claude about your athletic performance. Full-stack: React + FastAPI + pgvector + Redis.',
    language: 'Python',
    languageColor: '#3572a5',
    stars: 0,
    github: 'https://github.com/goncalopereira13k/Claudius',
    demo: null,
    tags: ['React', 'FastAPI', 'Claude API', 'pgvector', 'Docker'],
  },
  {
    name: 'langchain-rag-agent',
    description:
      'RAG system that answers questions over unstructured text using LangChain, Claude Sonnet, and pgvector. Includes an agentic mode that iteratively refines queries and prompt-injection defences.',
    language: 'Python',
    languageColor: '#3572a5',
    stars: 0,
    github: 'https://github.com/goncalopereira13k/langchain-rag-agent',
    demo: null,
    tags: ['LangChain', 'Claude API', 'pgvector', 'Ollama'],
  },
  {
    name: 'TextScope',
    description:
      'A grep-like CLI tool built in TypeScript/Bun for pattern matching in text files using regular expressions. Built as part of the CodeCrafters "Build your own grep" challenge.',
    language: 'TypeScript',
    languageColor: '#3178c6',
    stars: 0,
    github: 'https://github.com/goncalopereira13k/TextScope',
    demo: null,
    tags: ['TypeScript', 'Bun', 'CLI', 'Regex'],
  },
  {
    name: 'Lame-fo-Gife',
    description:
      'Modern interactive board game application built with React, TypeScript, and Vite. Mobile-first design with adaptive layouts and hot-module replacement for rapid iteration.',
    language: 'TypeScript',
    languageColor: '#3178c6',
    stars: 0,
    github: 'https://github.com/goncalopereira13k/Lame-fo-Gife',
    demo: null,
    tags: ['React', 'TypeScript', 'Vite', 'SCSS'],
  },
]
