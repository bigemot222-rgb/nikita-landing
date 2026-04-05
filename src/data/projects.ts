export interface Project {
  description: string;
  stack: string[];
}

export const projects: Project[] = [
  {
    description:
      'Платформа для автоматического сбора и анализа информации из открытых источников. Несколько AI-моделей работают параллельно, результаты объединяются в единый отчёт. Real-time обновления через WebSocket, экспорт в Excel, PDF, PowerPoint.',
    stack: ['React 19', 'Fastify 5', 'PostgreSQL', 'WebSocket', 'Claude API', 'Gemini API'],
  },
  {
    description:
      'SaaS Telegram-бот для кондитеров: расчёт себестоимости изделий с учётом ингредиентов, труда и накладных расходов. Три тарифа подписки через YooKassa, реферальная программа, промокоды, напоминания по 11 часовым поясам.',
    stack: ['Python', 'aiogram 3.0', 'PostgreSQL', 'Redis', 'YooKassa'],
  },
  {
    description:
      'Telegram-бот для продажи VPN-подписок. Автоматические платежи, тарифные планы с автопродлением, интеграция с панелью управления. Развёртывание через Docker Compose.',
    stack: ['Python', 'aiogram 3.x', 'FastAPI', 'PostgreSQL', 'Docker'],
  },
  {
    description:
      'Внутренний дашборд для маркетплейса: отслеживание заказов, аналитика продаж, автоматическая генерация отчётов. Интеграция с API Ozon и Wildberries, ежедневные сводки в Telegram.',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Telegram API'],
  },
  {
    description:
      'AI-чатбот для клиентской поддержки e-commerce. Автоматически отвечает на 80% типовых вопросов, переводит сложные кейсы на оператора. Обучен на базе знаний заказчика.',
    stack: ['Python', 'Claude API', 'FastAPI', 'Redis', 'WebSocket'],
  },
  {
    description:
      'CRM-система для агентства недвижимости. Воронка сделок, автоназначение менеджеров, интеграция с Авито и ЦИАН, push-уведомления о новых объектах.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Telegram API'],
  },
  {
    description:
      'Сервис автоматической генерации коммерческих предложений. Менеджер заполняет форму, AI формирует PDF с брендированным дизайном и отправляет клиенту на почту.',
    stack: ['Python', 'FastAPI', 'Claude API', 'Puppeteer', 'PostgreSQL'],
  },
  {
    description:
      'Telegram-бот для фитнес-студии: запись на тренировки, абонементы, автосписание, напоминания за час до занятия. Админка с расписанием и статистикой загрузки залов.',
    stack: ['Python', 'aiogram 3.x', 'PostgreSQL', 'Redis', 'YooKassa'],
  },
  {
    description:
      'Парсер и агрегатор цен для дистрибьютора электроники. Мониторинг 12 поставщиков, автообновление прайсов каждые 30 минут, алерты в Telegram при изменении цен более 5%.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Telegram API'],
  },
];
