import { cn } from "@/lib/cn";

/** Mono section label: "(02) The problem". Not a heading. */
export function Eyebrow({
  num,
  children,
  className,
  onNight = false,
}: {
  num?: string;
  children: React.ReactNode;
  className?: string;
  onNight?: boolean;
}) {
  return (
    <p className={cn("mono-label mb-5 flex items-center gap-2", className)}>
      {num && <span className={onNight ? "text-vermilion-bright" : "text-vermilion-strong"}>({num})</span>}
      <span className={onNight ? "text-on-night-muted" : "text-muted"}>{children}</span>
    </p>
  );
}
