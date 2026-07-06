import type { Difficulty } from "@/data/types";
import { difficultyOrder, difficultyMeta } from "@/lib/ski";
import { cn } from "@/lib/utils";

export function DifficultyBar({
  mix,
  className,
}: {
  mix: Record<Difficulty, number>;
  className?: string;
}) {
  return (
    <div className={cn("flex h-2 w-full overflow-hidden rounded-full", className)}>
      {difficultyOrder.map((d) =>
        mix[d] > 0 ? (
          <span
            key={d}
            style={{ width: `${mix[d]}%`, backgroundColor: difficultyMeta[d].color }}
            title={`${mix[d]}%`}
          />
        ) : null,
      )}
    </div>
  );
}
