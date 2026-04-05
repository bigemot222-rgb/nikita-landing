import { motion } from 'framer-motion';
import { MessageSquare, Globe, Brain, RefreshCw, CreditCard, Server } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { services } from '../../data/services';

const ICON_MAP: Record<string, React.ElementType> = {
  MessageSquare, Globe, Brain, RefreshCw, CreditCard, Server,
};

export function Services(): React.ReactElement {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="services" className="py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading title="Услуги" subtitle="Что могу сделать для вашего бизнеса" />
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {services.map((service, i) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.div
                key={service.title}
                className="h-full"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              >
                <Card className="h-full">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
                    <Icon size={16} className="text-primary" />
                  </div>
                  <h3 className="text-[14px] font-semibold text-white mb-1.5">{service.title}</h3>
                  <p className="text-[13px] text-muted leading-relaxed mb-2">{service.description}</p>
                  <p className="text-[12px] text-gray leading-relaxed mb-3">{service.details}</p>
                  <p className="text-[14px] font-semibold text-primary mt-auto pt-2 border-t border-border">{service.price}</p>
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
