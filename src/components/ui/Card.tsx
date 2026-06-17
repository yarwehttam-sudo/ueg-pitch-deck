interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  active?: boolean;
}

export default function Card({ children, className = "", onClick, active }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl p-6 transition-all duration-300 ${
        active
          ? "shadow-lg scale-[1.01]"
          : "hover:shadow-md hover:scale-[1.005]"
      } ${onClick ? "cursor-pointer select-none" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
