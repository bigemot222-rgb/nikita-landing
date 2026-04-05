import { motion } from 'framer-motion';
import { Code, Rocket, Zap } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { SectionHeading } from '../ui/SectionHeading';

const HIGHLIGHTS = [
  {
    icon: Code,
    title: 'Python + TypeScript',
    text: 'Backend на FastAPI/Fastify, frontend на React, боты на aiogram. Под каждую задачу выбираю оптимальный стек, а не впихиваю всё в один фреймворк. Результат: быстрее разработка, стабильнее код.',
  },
  {
    icon: Rocket,
    title: 'Один вместо команды',
    text: 'Архитектура, код, платежи, сервер, деплой, поддержка. Всё в одних руках. Вы общаетесь с одним человеком, а не координируете пятерых. Быстрее согласование, меньше бюджет, выше контроль качества.',
  },
  {
    icon: Zap,
    title: 'AI приносит деньги',
    text: 'Claude, GPT, Gemini внутри вашего продукта. Не чат-бот ради чат-бота, а автоматизация, которая экономит часы работы и увеличивает выручку. Параллельные пайплайны, чекпоинты, real-time обработка.',
  },
] as const;

export function About(): React.ReactElement {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="about" className="py-20 md:py-28 relative section-glow">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading title="Обо мне" subtitle="Fullstack-разработчик с фокусом на коммерческие продукты" />

        <motion.p
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-[15px] text-muted leading-relaxed max-w-3xl mx-auto text-center mb-12"
        >
          Вы получаете готовый продукт, который принимает оплату с первого дня.
          9 проектов уже работают в продакшене и приносят деньги своим владельцам.
          Не нужна команда из пяти человек. Один разработчик закрывает весь цикл: от архитектуры до деплоя.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
              className="card-glow rounded-2xl p-5"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
                <Icon size={16} className="text-primary" />
              </div>
              <h3 className="text-[14px] font-semibold text-white mb-2">{title}</h3>
              <p className="text-[13px] text-gray leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="line-glow mt-20" />
    </section>
  );
}
