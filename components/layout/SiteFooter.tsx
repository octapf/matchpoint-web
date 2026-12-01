"use client";

import Link from "next/link";
import { PRIVACY_PATH } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="mt-auto shrink-0 border-t border-mp-border bg-mp-bg py-1.5 text-center text-[10px] leading-tight text-mp-text-muted sm:text-[11px]"
      role="contentinfo"
    >
      <p className="flex flex-wrap items-center justify-center gap-x-1 gap-y-0.5">
        <span>Matchpoint · © {year}</span>
        <span aria-hidden className="text-mp-text-muted/50">
          ·
        </span>
        <Link
          href="/terminos-y-condiciones"
          className="text-mp-text-secondary underline-offset-2 transition-colors hover:text-mp-yellow hover:underline"
        >
          Términos y condiciones
        </Link>
        <span aria-hidden className="text-mp-text-muted/50">
          ·
        </span>
        <Link
          href={PRIVACY_PATH.es}
          className="text-mp-text-secondary underline-offset-2 transition-colors hover:text-mp-yellow hover:underline"
        >
          Política de privacidad
        </Link>
      </p>
    </footer>
  );
}
