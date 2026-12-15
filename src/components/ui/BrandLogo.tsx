import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  showText?: boolean;
  /** `nav` = wordmark + IT SOLUTIONS; `full` = includes services line */
  variant?: "nav" | "full";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  href?: string;
}

/** Fixed heights — no responsive jump so logo never suddenly looks oversized */
const sizes = {
  sm: { className: "h-8 w-auto max-h-8", width: 120, height: 32 },
  md: { className: "h-10 w-auto max-h-10", width: 160, height: 40 },
  lg: { className: "h-12 w-auto max-h-12", width: 192, height: 48 },
  xl: { className: "h-14 w-auto max-h-14", width: 224, height: 56 },
};

export default function BrandLogo({
  variant = "nav",
  size = "md",
  className,
  href = "/",
}: BrandLogoProps) {
  const s = sizes[size];
  const src =
    variant === "full" ? "/logo-codabhi.png" : "/logo-codabhi-nav.png";

  const image = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="CODABHI IT SOLUTIONS"
      width={s.width}
      height={s.height}
      className={cn(
        "block max-w-[200px] object-contain object-left",
        s.className,
        className
      )}
      decoding="async"
    />
  );

  if (href) {
    return (
      <Link
        href={href}
        className="inline-flex shrink-0 items-center"
        aria-label="CODABHI home"
      >
        {image}
      </Link>
    );
  }

  return image;
}

/** Compact wordmark for places that still need text styling */
export function BrandText({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const textSize =
    size === "sm"
      ? "text-base"
      : size === "lg"
        ? "text-xl"
        : size === "xl"
          ? "text-4xl"
          : "text-lg";

  return (
    <span className={cn("font-semibold uppercase tracking-tight", textSize, className)}>
      <span className="text-neutral-400">Cod</span>
      <span className="text-[#ff6a00]">Abhi</span>
    </span>
  );
}

export function LogoMark({ size = "md" }: { size?: "sm" | "md" | "lg" | "xl" }) {
  return <BrandLogo showText={false} size={size} href={undefined} />;
}
