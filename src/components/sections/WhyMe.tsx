import { motion } from 'framer-motion';
import { Layers, DollarSign, ShieldCheck, Cpu, Clock, MessageCircle, Send } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

const STATS = [
  { value: '9+', label: 'Проектов в продакшене' },
  { value: '2', label: 'Языка: Python + TS' },
  { value: '4+', label: 'AI-модели интегрированы' },
  { value: '24/7', label: 'Проекты работают' },
] as const;

const ADVANTAGES = [
  {
    icon: Layers,
    title: 'Полный цикл разработки',
    text: 'Не передаю проект другому. Сам проектирую архитектуру, пишу backend и frontend, подключаю платежи, настраиваю сервер, деплою и слежу за работоспособностью. Один разработчик вместо команды.',
  },
  {
    icon: DollarSign,
    title: 'Продукты, которые зарабатывают',
    text: 'Каждый мой проект принимает оплату: подписки через YooKassa, тарифные планы, реферальные программы, промокоды. Не прототип "для портфолио", а работающий бизнес-инструмент.',
  },
  {
    icon: ShieldCheck,
    title: 'Production-grade качество',
    text: 'Система чекпоинтов, обработка ошибок на каждом уровне, автоперезапуск при сбоях, ротация логов, Redis-кэширование. Код работает стабильно даже под нагрузкой и не падает ночью.',
  },
  {
    icon: Cpu,
    title: 'Настоящие AI-интеграции',
    text: 'Не просто "подключил API ChatGPT". Параллельные пайплайны из нескольких моделей, структурирование данных, real-time обработка, чекпоинты для отказоустойчивости. AI работает как часть системы.',
  },
  {
    icon: Clock,
    title: 'Быстрый старт',
    text: 'Первые результаты в течение нескольких дней. Работаю итерациями: показываю промежуточные результаты, собираю обратную связь, корректирую курс. Вы видите прогресс каждый день.',
  },
  {
    icon: MessageCircle,
    title: 'Прозрачная коммуникация',
    text: 'Всегда на связи в Telegram. Объясняю технические решения простым языком. Предупреждаю о рисках заранее. Если что-то идёт не так, вы узнаете первым, а не последним.',
  },
] as const;

export function WhyMe(): React.ReactElement {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section className="py-20 md:py-28 relative section-glow">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading title="Почему я" subtitle="Конкретные факты, не маркетинговые обещания" />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8"
        >
          {STATS.map(({ value, label }) => (
            <div key={label} className="card-glow rounded-2xl p-5 text-center">
              <p className="text-[28px] md:text-[32px] font-bold text-glow">{value}</p>
              <p className="text-[11px] text-gray mt-1 tracking-wide uppercase">{label}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ADVANTAGES.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              className="h-full"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.08 }}
            >
              <Card className="h-full">
                <div className="shrink-0 w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
                  <Icon size={16} className="text-primary" />
                </div>
                <h3 className="text-[14px] font-semibold text-white mb-1.5">{title}</h3>
                <p className="text-[12px] text-gray leading-relaxed">{text}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="https://t.me/blizo22">
            <Send size={15} className="mr-2" />
            Обсудить проект
          </Button>
        </div>
      </div>
      <div className="line-glow mt-20" />
    </section>
  );
}
