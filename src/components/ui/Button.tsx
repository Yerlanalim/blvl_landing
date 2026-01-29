import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white hover:brightness-95 shadow-(--shadow-soft)",
  secondary:
    "bg-card text-text border border-border hover:border-transparent hover:shadow-(--shadow-card)",
  outline:
    "border border-border text-text hover:border-accent",
  ghost: "text-text hover:bg-black/5",
};

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition",
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
