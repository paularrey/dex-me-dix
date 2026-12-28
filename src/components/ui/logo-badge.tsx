import Image from "next/image";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Brand logo badge — crisp SVG, works at any size. */
export function LogoBadge({ className }: { className?: string }) {
  return (
    <Image
      src={site.logo}
      alt="DexMedix logo"
      width={44}
      height={44}
      className={cn("shrink-0", className)}
      priority
    />
  );
}
