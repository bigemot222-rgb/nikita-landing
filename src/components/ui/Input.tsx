import { type UseFormRegisterReturn } from 'react-hook-form';

interface InputProps {
  label: string;
  type?: 'text' | 'email' | 'tel';
  placeholder?: string;
  textarea?: boolean;
  register: UseFormRegisterReturn;
  error?: string;
}

export function Input({
  label,
  type = 'text',
  placeholder,
  textarea = false,
  register,
  error,
}: InputProps): React.ReactElement {
  const fieldClass =
    'w-full bg-bg border border-border rounded-lg px-4 py-3 text-[14px] text-dark placeholder:text-gray/40 transition-all duration-300 focus:border-primary/40 focus:shadow-[0_0_20px_rgba(6,182,212,0.08)] focus:outline-none';

  return (
    <div>
      <label className="block text-[12px] font-medium text-gray mb-1.5 tracking-wide uppercase">{label}</label>
      {textarea ? (
        <textarea className={`${fieldClass} min-h-[110px] resize-y`} placeholder={placeholder} {...register} />
      ) : (
        <input type={type} className={fieldClass} placeholder={placeholder} {...register} />
      )}
      {error && <p className="mt-1 text-[12px] text-red-400 pl-1">{error}</p>}
    </div>
  );
}
