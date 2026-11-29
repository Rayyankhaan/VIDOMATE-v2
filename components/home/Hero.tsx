"use client";

import { motion } from "motion/react";
import { PlatformSelector } from "@/components/downloader/PlatformSelector";
import { UrlInput } from "@/components/downloader/UrlInput";
import type { LocaleDictionary } from "@/lib/i18n/types";

export function Hero({
  copy,
  localePrefix = "",
  platformNames,
}: {
  copy?: LocaleDictionary["hero"];
  localePrefix?: string;
  platformNames?: Record<string, string>;
}) {
  return (
    <section id="downloader-input" className="hero-glow studio-grid relative overflow-hidden border-b border-fg/10">
      <div className="container-x py-16 text-center sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mx-auto mb-4 text-xs font-semibold tracking-[0.18em] text-accent">
            {copy?.eyebrow ?? "ALL-IN-ONE VIDEO DOWNLOADER"}
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
            {copy?.titlePart1 ?? "Download videos. "}
            <span className="gradient-text">{copy?.titleHighlight ?? "Anywhere."}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {copy?.subtitle ?? "Your favorite videos, photos and reels in one place."}
          </p>
        </motion.div>

        <motion.div
          className="mx-auto mt-10 max-w-3xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        >
          <UrlInput large copy={copy} localePrefix={localePrefix} />
        </motion.div>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <PlatformSelector localePrefix={localePrefix} platformNames={platformNames} />
          <p className="mt-6 text-xs font-medium tracking-wide text-muted">
            {copy?.fastSimpleMobile ?? "Fast · Simple · Mobile-friendly"}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
