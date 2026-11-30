import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-[#12121a] p-6",
        hover && "transition-colors duration-300 hover:border-cyan-500/30",
        className
      )}
    >
      {children}
    </div>
  );
}
