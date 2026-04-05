export interface SkillGroup {
  group: string;
  icon: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    group: 'Backend',
    icon: 'Server',
    items: ['Python', 'Node.js', 'TypeScript', 'FastAPI', 'Fastify', 'aiogram 3.x', 'SQLAlchemy', 'Drizzle ORM', 'Celery', 'GraphQL'],
  },
  {
    group: 'Frontend',
    icon: 'Layout',
    items: ['React', 'Next.js', 'TypeScript', 'TailwindCSS', 'Framer Motion', 'Vite', 'HTML/CSS'],
  },
  {
    group: 'Базы данных',
    icon: 'Database',
    items: ['PostgreSQL', 'Redis', 'MongoDB', 'SQLite'],
  },
  {
    group: 'AI-интеграции',
    icon: 'Brain',
    items: ['Claude API', 'OpenAI GPT', 'Gemini', 'Perplexity', 'LangChain', 'RAG'],
  },
  {
    group: 'Платежи',
    icon: 'CreditCard',
    items: ['YooKassa', 'Telegram Payments', 'Stripe', 'Подписочные модели'],
  },
  {
    group: 'Инфраструктура',
    icon: 'Cloud',
    items: ['Linux', 'Docker', 'Nginx', 'CI/CD', 'VPS', 'systemd', 'WebSocket', 'Git'],
  },
];
