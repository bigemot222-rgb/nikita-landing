interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps): React.ReactElement {
  return (
    <div className={`card-glow rounded-2xl p-5 flex flex-col ${className}`}>
      {children}
    </div>
  );
}
