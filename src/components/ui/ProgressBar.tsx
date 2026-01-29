import { cn } from "@/lib/cn";

type ProgressBarProps = {
  value: number;
  showLabel?: boolean;
  className?: string;
};

export function ProgressBar({
  value,
  showLabel = true,
  className,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      className={cn(
        "flex items-center gap-3 text-xs font-semibold text-muted",
        className,
      )}
    >
      <div className="relative h-1 w-full overflow-hidden rounded-full bg-black/5">
        <div
          className="h-full rounded-full bg-accent transition-[width]"
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel ? <span className="tabular-nums">{clamped}%</span> : null}
    </div>
  );
}
