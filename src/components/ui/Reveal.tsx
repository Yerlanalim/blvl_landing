import { cn } from "@/lib/cn";
import { useReveal } from "@/hooks/useReveal";

type RevealProps = React.HTMLAttributes<HTMLDivElement> & {
  delayMs?: number;
};

export function Reveal({ delayMs = 0, className, ...props }: RevealProps) {
  const { ref, isVisible } = useReveal({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        className,
      )}
      style={{ transitionDelay: `${delayMs}ms` }}
      {...props}
    />
  );
}
