import { cn } from "@/lib/utils";

export function Logo({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 text-brand-400"
        aria-hidden="true"
      >
        <path d="M1 28 L11 7 L17 19 L21 11 L31 28 Z" fill="currentColor" />
        <path d="M8.6 14 L11 7 L13.4 14 L11.9 12.9 L11 13.8 L10.1 12.9 Z" fill="#fff" />
        <path
          d="M19.4 15 L21 11 L23.2 15.6 L22 14.8 L21 15.5 L20.2 14.8 Z"
          fill="#fff"
          opacity="0.9"
        />
      </svg>
      {showWordmark && (
        <span className="font-display text-xl font-extrabold tracking-tight text-fg">
          Skaoi
        </span>
      )}
    </span>
  );
}
