"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, Menu } from "lucide-react";
import { useState } from "react";
import { useAuthModal } from "@/hooks/use-modals";

export default function Navbar() {
  const t = useTranslations("Navbar"); // Assuming you have translations for Navbar
  const authModal = useAuthModal();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-white/20 bg-black/30 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          <span className="bg-gradient-to-r from-rose-500 to-amber-500 bg-clip-text text-transparent">
            MoreEvent
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center space-x-6 md:flex">
          <Link href="/" className="text-white transition hover:text-rose-200">
            {t("home")}
          </Link>
          <Link
            href="/events"
            className="text-white transition hover:text-rose-200"
          >
            {t("search")}
          </Link>
          <Link
            href="/about"
            className="text-white transition hover:text-rose-200"
          >
            {t("filter")}
          </Link>
        </nav>

        {/* Search and CTA */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20"
          >
            <Search className="size-5" />
            <span className="sr-only">{t("search")}</span>
          </Button>
          <Button
            onClick={() => {
              authModal.setOpen(true);
            }}
            variant="secondary"
            className="hidden md:flex"
          >
            {t("getStarted")}
          </Button>
          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/20 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-white/20 bg-white/10 px-6 py-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col space-y-4">
            <Link
              href="/events"
              className="text-white transition hover:text-rose-200"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("home")}
            </Link>
            <Link
              href="/about"
              className="text-white transition hover:text-rose-200"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("search")}
            </Link>
            <Link
              href="/contact"
              className="text-white transition hover:text-rose-200"
              onClick={() => setIsMenuOpen(false)}
            >
              {t("filter")}
            </Link>
            <Button variant={"secondary"} onClick={() => setIsMenuOpen(false)}>
              {t("getStarted")}
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
