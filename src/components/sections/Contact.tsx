import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { Send, CheckCircle, Mail } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { SectionHeading } from '../ui/SectionHeading';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

interface FormData {
  name: string;
  contact: string;
  message: string;
}

const FORMSPREE_URL = import.meta.env.VITE_FORMSPREE_URL as string | undefined;

export function Contact(): React.ReactElement {
  const { ref, isInView } = useScrollAnimation();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    if (!FORMSPREE_URL) {
      setError(true);
      return;
    }
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setSent(true);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="max-w-md mx-auto px-6">
        <SectionHeading title="Контакты" subtitle="Расскажите о задаче, предложу решение" />

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {sent ? (
            <motion.div
              className="text-center py-12 card-glow rounded-2xl"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <CheckCircle size={40} className="text-success mx-auto mb-3" />
              <p className="text-[16px] font-semibold text-white">Отправлено</p>
              <p className="text-[13px] text-gray mt-1">Свяжусь в ближайшее время</p>
            </motion.div>
          ) : (
            <div className="card-glow rounded-2xl p-6">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                  label="Имя"
                  placeholder="Как к вам обращаться"
                  register={register('name', { required: 'Введите имя' })}
                  error={errors.name?.message}
                />
                <Input
                  label="Контакт"
                  placeholder="@username или email"
                  register={register('contact', { required: 'Введите контакт' })}
                  error={errors.contact?.message}
                />
                <Input
                  label="Задача"
                  placeholder="Что нужно сделать"
                  textarea
                  register={register('message', { required: 'Опишите задачу' })}
                  error={errors.message?.message}
                />
                {error && (
                  <p className="text-[12px] text-red-400">Ошибка отправки. Напишите в Telegram.</p>
                )}
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Отправка...' : 'Отправить'}
                </Button>
              </form>
            </div>
          )}
        </motion.div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href="https://t.me/blizo22"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-primary hover:text-accent transition-colors"
          >
            <Send size={14} />
            @blizo22
          </a>
          <a
            href="mailto:krolevecky22@mail.ru"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-gray hover:text-dark transition-colors"
          >
            <Mail size={14} />
            krolevecky22@mail.ru
          </a>
        </div>
      </div>
    </section>
  );
}
