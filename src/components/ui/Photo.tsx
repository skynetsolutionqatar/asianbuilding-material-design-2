import Image from "next/image";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";

/** A cover-cropped photo filling its box. The box sets size and radius via `className`. */
export function Photo({
  src,
  alt,
  sizes,
  priority,
  className,
  imgClassName,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-placeholder", className)}>
      <Image src={asset(src)} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", imgClassName)} />
    </div>
  );
}
