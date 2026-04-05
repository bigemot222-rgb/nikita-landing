import { motion } from 'framer-motion';
import { Server, Layout, Database, Brain, CreditCard, Cloud } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { skills } from '../../data/skills';

const ICON_MAP: Record<string, React.ElementType> = {
  Server, Layout, Database, Brain, CreditCard, Cloud,
};

export function Skills(): React.ReactElement {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading title="Технологии" subtitle="Стек, с которым работаю каждый день" />
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {skills.map((group, i) => {
            const Icon = ICON_MAP[group.icon];
            return (
              <motion.div
                key={group.group}
                className="h-full"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              >
                <Card className="h-full">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
                    <Icon size={16} className="text-primary" />
                  </div>
                  <h3 className="text-[14px] font-semibold text-white mb-3">{group.group}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 text-[11px] text-primary/80 bg-primary/5 rounded border border-primary/15 font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
      <div className="line-glow mt-20" />
    </section>
  );
}
