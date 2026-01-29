import { cn } from "@/lib/cn";

type VideoFrameProps = React.VideoHTMLAttributes<HTMLVideoElement> & {
  poster?: string;
  containerClassName?: string;
};

export function VideoFrame({
  className,
  containerClassName,
  ...props
}: VideoFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[24px] border border-border bg-white shadow-(--shadow-soft)",
        containerClassName,
      )}
    >
      <video
        className={cn("h-full w-full object-cover", className)}
        playsInline
        preload="metadata"
        {...props}
      />
    </div>
  );
}
