import { cn } from "@/lib/cn";

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-(--radius-card) border border-border bg-card shadow-(--shadow-card)",
        className,
      )}
      {...props}
    />
  );
}
