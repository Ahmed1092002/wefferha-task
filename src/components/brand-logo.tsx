import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  inverse?: boolean;
  priority?: boolean;
}

export function BrandLogo({ className = "w-36", inverse = false, priority = false }: BrandLogoProps) {
  if (!inverse) {
    return (
      <span className={`relative block aspect-[280/83] ${className}`}>
        <Image
          src="/mothmer-logo.png"
          alt="Mothmer"
          fill
          priority={priority}
          sizes="160px"
          className="object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`relative block aspect-[280/83] ${className}`}>
      <span className="absolute inset-0">
        <Image src="/mothmer-logo.png" alt="Mothmer" fill priority={priority} sizes="180px" className="object-contain brightness-0 invert" />
        <Image src="/mothmer-logo.png" alt="" fill priority={priority} sizes="180px" className="object-contain [clip-path:inset(0_0_0_54%)]" />
      </span>
    </span>
  );
}
