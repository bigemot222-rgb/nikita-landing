export interface Service {
  title: string;
  description: string;
  details: string;
  icon: string;
  price: string;
}

export const services: Service[] = [
  {
    title: 'Telegram-боты',
    description: 'От бота-помощника до полноценного SaaS с платежами, подписками и админкой.',
    details: 'Подключение YooKassa, реферальные программы, промокоды, напоминания, экспорт данных. Бот как полноценный бизнес-инструмент.',
    icon: 'MessageSquare',
    price: 'от 10 000 ₽',
  },
  {
    title: 'Веб-приложения',
    description: 'React + Node.js: от лендинга до дашборда с real-time данными.',
    details: 'SPA и SSR, авторизация, WebSocket для live-обновлений, интеграция с внешними API, адаптивный дизайн, SEO-оптимизация.',
    icon: 'Globe',
    price: 'от 30 000 ₽',
  },
  {
    title: 'AI-решения',
    description: 'Интеграция Claude, GPT, Gemini в ваш продукт.',
    details: 'Чат-боты для поддержки, генерация документов и отчётов, анализ данных, автоматизация рутинных задач через AI. RAG, LangChain, параллельные пайплайны.',
    icon: 'Brain',
    price: 'от 25 000 ₽',
  },
  {
    title: 'Парсинг и автоматизация',
    description: 'Автоматический сбор и обработка данных из любых источников.',
    details: 'Мониторинг цен, агрегация прайсов, скрейпинг сайтов, алерты при изменениях, выгрузка в Excel и Telegram. Обход защит и капч.',
    icon: 'RefreshCw',
    price: 'от 10 000 ₽',
  },
  {
    title: 'Интеграция платежей',
    description: 'YooKassa, Telegram Payments, Stripe, подписочные модели.',
    details: 'Рекуррентные платежи, тарифные планы, автопродление, возвраты, реферальные бонусы. Полная автоматизация монетизации.',
    icon: 'CreditCard',
    price: 'от 10 000 ₽',
  },
  {
    title: 'Деплой и серверы',
    description: 'VPS, Docker, Nginx, CI/CD. Настрою и запущу в продакшен.',
    details: 'Автоматические бэкапы, мониторинг, ротация логов, SSL, автоперезапуск при сбоях. Ваш проект работает 24/7 без вмешательства.',
    icon: 'Server',
    price: 'от 5 000 ₽',
  },
];
