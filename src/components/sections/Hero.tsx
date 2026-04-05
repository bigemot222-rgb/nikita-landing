import { motion } from 'framer-motion';
import { Send, ArrowDown } from 'lucide-react';
import { Button } from '../ui/Button';
import { HeroBackground } from './HeroBackground';

const CLIENTS = ['Предприниматели', 'Стартапы', 'Агентства'] as const;

export function Hero(): React.ReactElement {
  return (
    <section className="min-h-screen flex items-center pt-16 relative overflow-hidden bg-grid">
      <HeroBackground />
      <div className="hero-glow absolute inset-0 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 py-20 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-1.5 text-[12px] font-medium text-gray mb-8 tracking-wide"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-success animate-pulse-ring" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              ОТКРЫТ К ПРОЕКТАМ
            </motion.div>

            <motion.h1
              className="text-[42px] md:text-[56px] lg:text-[64px] font-bold leading-[1.05] tracking-tight text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              FULLSTACK-
              <br />
              <span className="text-glow">РАЗРАБОТЧИК</span>
            </motion.h1>

            <motion.p
              className="mt-6 text-[16px] md:text-[18px] text-gray max-w-lg leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Создаю коммерческие Telegram-ботов, веб-приложения и AI-решения под ключ.
              Полный цикл: от архитектуры до деплоя. Каждый проект принимает оплату и работает стабильно.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col sm:flex-row items-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Button href="https://t.me/blizo22">
                <Send size={15} className="mr-2" />
                Написать в Telegram
              </Button>
              <Button href="#projects" variant="secondary">
                Смотреть кейсы
                <ArrowDown size={14} className="ml-2" />
              </Button>
            </motion.div>

            <motion.div
              className="mt-10 inline-flex items-center gap-2.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <span className="text-[11px] text-gray uppercase tracking-wider shrink-0">Работаю с:</span>
              {CLIENTS.map((c) => (
                <span key={c} className="px-3 py-1 text-[11px] text-muted border border-border rounded-full whitespace-nowrap">
                  {c}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="hidden lg:flex flex-col gap-3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {[
              { value: '9+', label: 'Проектов в продакшене' },
              { value: '2', label: 'Стека: Python + TypeScript' },
              { value: '24/7', label: 'Проекты работают стабильно' },
            ].map(({ value, label }) => (
              <div key={label} className="card-glow rounded-2xl p-5 flex items-center gap-4">
                <span className="text-[28px] font-bold text-glow leading-none">{value}</span>
                <span className="text-[13px] text-gray">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 line-glow" />
    </section>
  );
}
