"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Hero() {
  const t = useTranslations("HomePage");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      aria-label="Hero"
      className="relative isolate flex w-full items-center justify-center"
    >
      {/* Background image */}
      <div className="h-screen w-full">
        <Image
          src="/images/hero.jpg"
          alt="Discover events background"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Color gradient overlay (replaces bg-black/80) */}
      <div className="pointer-events-none absolute inset-0">
        {/* Vibrant color sweep */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-rose-700/60 via-fuchsia-700/50 to-amber-500/40 md:bg-gradient-to-r"
        />
        {/* Subtle vignette for readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent"
        />
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
        <div className="mx-auto w-full max-w-3xl text-center text-white">
          <span
            className={`inline-flex translate-y-10 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90 opacity-0 backdrop-blur-md transition delay-0 duration-700 ease-out ${mounted ? "translate-y-0 opacity-100" : ""}`}
          >
            {/* Decorative pulse dot */}
            <span
              className="inline-block size-2 animate-pulse rounded-full bg-amber-300"
              aria-hidden="true"
            />
            {t("heroBadge")}
          </span>

          <h1
            className={`mt-5 translate-y-10 text-4xl leading-tight font-bold text-balance opacity-0 transition delay-200 duration-700 ease-out sm:text-5xl md:text-6xl ${mounted ? "translate-y-0 opacity-100" : ""}`}
          >
            <span className="bg-gradient-to-r from-rose-200 via-amber-200 to-rose-100 bg-clip-text text-transparent">
              {t("heroTitle")}
            </span>
          </h1>

          <p
            className={`mt-4 translate-y-10 text-base text-pretty text-white/85 opacity-0 transition delay-300 duration-700 ease-out sm:text-lg ${mounted ? "translate-y-0 opacity-100" : ""}`}
          >
            {t("heroDescription")}
          </p>

          {/* Search */}
          <form
            className={`mt-8 translate-y-10 opacity-0 transition delay-500 duration-700 ease-out ${mounted ? "translate-y-0 opacity-100" : ""}`}
            aria-label="Search events"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="mx-auto flex max-w-2xl flex-col items-stretch gap-2 sm:grid sm:grid-cols-[1fr_auto] sm:gap-2 sm:rounded-full sm:border sm:border-white/15 sm:bg-white/10 sm:p-2 sm:ring-1 sm:ring-white/15 sm:backdrop-blur-md sm:transition sm:focus-within:ring-white/30">
              <div className="relative">
                <Input
                  placeholder={t("heroSearchPlaceholder")}
                  aria-label={t("heroSearchPlaceholder")}
                  className="h-12 w-full rounded-full border border-white/15 bg-white/10 pl-11 text-white ring-1 ring-white/15 backdrop-blur-md placeholder:text-white/70 focus-visible:ring-white/30 sm:rounded-full sm:border-0 sm:bg-transparent sm:ring-0 sm:focus-visible:ring-0 sm:focus-visible:ring-offset-0"
                />
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/80"
                  aria-hidden="true"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="h-12 rounded-full border-0 bg-gradient-to-r from-rose-500 to-amber-500 px-5 text-white shadow-lg shadow-rose-500/20 transition hover:from-rose-400 hover:to-amber-400"
              >
                <span className="sr-only">{t("heroSearchCtaButton")}</span>
                <Search className="mr-2 size-4 sm:mr-2" />
                <span className="hidden sm:inline">
                  {t("heroSearchCtaButton")}
                </span>
              </Button>
            </div>

            {/* Helper text */}
            <p className="mx-auto mt-3 max-w-2xl text-xs text-white/70">
              {t("heroKeywordsForSearch")}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
