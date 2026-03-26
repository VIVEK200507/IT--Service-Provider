import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface GradientButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit";
}

const GradientButton = ({ children, to, onClick, variant = "primary", className, type = "button" }: GradientButtonProps) => {
  const base = "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-all duration-300 hover:scale-105";
  const styles =
    variant === "primary"
      ? `${base} text-primary-foreground hover:shadow-[var(--glow-primary)]`
      : `${base} border border-border text-foreground hover:bg-secondary hover:shadow-[var(--glow-accent)]`;

  const style = variant === "primary" ? { background: "var(--gradient-primary)" } : undefined;

  if (to) {
    return (
      <Link to={to} className={cn(styles, className)} style={style}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cn(styles, className)} style={style}>
      {children}
    </button>
  );
};

export default GradientButton;
