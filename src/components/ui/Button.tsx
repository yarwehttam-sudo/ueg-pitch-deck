interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  onClick?: () => void;
  className?: string;
  href?: string;
}

export default function Button({
  children,
  variant = "primary",
  onClick,
  className = "",
  href,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 select-none cursor-pointer";

  const variants = {
    primary: "bg-ueg-primary text-white hover:bg-ueg-accent active:scale-[0.98]",
    outline:
      "border-2 border-ueg-primary text-ueg-primary hover:bg-ueg-lightest active:scale-[0.98]",
    ghost: "text-ueg-primary hover:bg-ueg-lightest active:scale-[0.98]",
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
