import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-6 md:px-10 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`font-label text-xs md:text-sm font-semibold tracking-[0.2em] uppercase ${
        light ? "text-white/80" : "text-orange"
      }`}
    >
      {children}
    </p>
  );
}

export function ButtonPrimary({
  children,
  href,
  className = "",
}: {
  children: ReactNode;
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`font-label inline-flex items-center justify-center gap-2 bg-navy px-7 py-4 text-sm font-semibold tracking-wide uppercase text-white transition-colors hover:bg-navy-light ${className}`}
    >
      {children}
    </a>
  );
}

export function ButtonSecondary({
  children,
  href,
  light = false,
  className = "",
}: {
  children: ReactNode;
  href: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`font-label inline-flex items-center justify-center gap-2 border px-7 py-4 text-sm font-semibold tracking-wide uppercase transition-colors ${
        light
          ? "border-navy/40 text-ink hover:border-navy hover:bg-navy/5"
          : "border-white/40 text-white hover:border-white hover:bg-white/10"
      } ${className}`}
    >
      {children}
    </a>
  );
}

export function ButtonOrange({
  children,
  href,
  className = "",
}: {
  children: ReactNode;
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`font-label inline-flex items-center justify-center gap-2 bg-orange px-7 py-4 text-sm font-semibold tracking-wide uppercase text-white transition-colors hover:bg-orange-light ${className}`}
    >
      {children}
    </a>
  );
}
