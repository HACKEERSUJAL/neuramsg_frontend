import Image from "next/image";
import { cn } from "@/lib/cn";

type Photo = { src: string; alt: string };

/** Three overlapping photos, the front one tilted. Decorative layout for page heroes. */
export function PhotoCollage({ photos, className, children }: { photos: [Photo, Photo, Photo]; className?: string; children?: React.ReactNode }) {
  const [a, b, c] = photos;
  return (
    <div className={cn("relative aspect-[5/5] w-full max-w-[560px]", className)}>
      <div className="absolute left-0 top-0 h-[62%] w-[58%] overflow-hidden rounded-[var(--radius-media)] shadow-2">
        <Image quality={85} src={a.src} alt={a.alt} fill priority sizes="(min-width:1024px) 320px, 58vw" className="object-cover" />
      </div>
      <div className="absolute right-0 top-[12%] h-[50%] w-[38%] overflow-hidden rounded-[var(--radius-media)] shadow-2">
        <Image quality={85} src={b.src} alt={b.alt} fill sizes="(min-width:1024px) 220px, 38vw" className="object-cover" />
      </div>
      <div className="absolute bottom-0 right-[8%] h-[44%] w-[62%] rotate-[2deg] overflow-hidden rounded-[var(--radius-media)] shadow-3 ring-4 ring-paper">
        <Image quality={85} src={c.src} alt={c.alt} fill sizes="(min-width:1024px) 340px, 62vw" className="object-cover" />
      </div>
      {children}
    </div>
  );
}
