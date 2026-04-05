import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { projects } from '../../data/projects';

export function Projects(): React.ReactElement {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="projects" className="py-20 md:py-28 relative section-glow">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading title="Проекты" subtitle="Реальные задачи, реальные результаты" />
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              className="h-full"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
            >
              <Card className="flex flex-col h-full">
                <p className="text-[13px] text-muted leading-relaxed flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-border">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[10px] font-medium text-gray bg-bg rounded border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="line-glow mt-20" />
    </section>
  );
}
