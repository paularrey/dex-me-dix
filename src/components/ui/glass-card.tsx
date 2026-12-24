import { cn } from "@/lib/utils";

/** Floating glass stat card used over hero/feature images. */
export function GlassCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("glass rounded-2xl px-5 py-4", className)}>{children}</div>
  );
}
