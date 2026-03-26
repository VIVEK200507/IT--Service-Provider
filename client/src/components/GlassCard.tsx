import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

const GlassCard = ({ children, className, hover = true, gradient = false }: GlassCardProps) => (
  <motion.div
    whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
    className={cn(
      "rounded-2xl p-6",
      gradient ? "gradient-border glass" : "glass",
      hover && "transition-shadow hover:shadow-[var(--glow-primary)]",
      className
    )}
  >
    {children}
  </motion.div>
);

export default GlassCard;
