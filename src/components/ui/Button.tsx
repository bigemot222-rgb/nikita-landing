interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  href?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
}

export function Button({
  children,
  variant = 'primary',
  href,
  type = 'button',
  disabled = false,
  onClick,
}: ButtonProps): React.ReactElement {
  const base =
    'inline-flex items-center justify-center px-7 py-3 text-[14px] font-semibold transition-all duration-300 cursor-pointer';
  const variants = {
    primary:
      'rounded-lg bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 hover:border-primary/50 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)] active:scale-[0.97]',
    secondary:
      'rounded-lg bg-bg-card text-dark border border-border hover:border-border-strong hover:bg-bg-card-hover active:scale-[0.97]',
    ghost:
      'text-gray hover:text-dark',
  };
  const disabledStyle = 'opacity-40 cursor-not-allowed';

  const className = `${base} ${variants[variant]} ${disabled ? disabledStyle : ''}`;

  if (href) {
    return (
      <a href={href} className={className} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={className} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
