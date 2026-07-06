import { cn } from "@/lib/utils";

/**
 * Entrance animation on load. Pure CSS (no JS dependency), so content is never
 * left invisible if scripts fail, and it respects reduced-motion preferences.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={cn("motion-safe:animate-rise", className)}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
