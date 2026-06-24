"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import SearchInput from "./SearchInput";

type NavLink = {
  label: string;
  href: string;
};

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Browse Guides", href: "/guides" },
  { label: "Submit Experience", href: "/submit-experience" },
  { label: "Community", href: "/community" },
  { label: "About Us", href: "/about" },
];

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const mobileMenuId = "primary-navigation";
  const menuButtonLabel = isMenuOpen
    ? "Close navigation menu"
    : "Open navigation menu";
  const handleNavClick = () => setIsMenuOpen(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tight text-blue-900">
            Sarkari-Kam
          </span>
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-base font-semibold transition ${
                    isActive
                      ? "border-b-2 border-blue-700 pb-1 text-blue-900"
                      : "text-slate-600 hover:text-blue-900"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <Suspense
            fallback={
              <div className="h-10 w-64 rounded-full border border-slate-200 bg-slate-50" />
            }
          >
            <SearchInput className="w-64" />
          </Suspense>

          <Link
            href="/signin"
            className="rounded-full bg-blue-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Sign In
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100 md:hidden"
          aria-label={menuButtonLabel}
          aria-expanded={isMenuOpen}
          aria-controls={mobileMenuId}
        >
          {isMenuOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </nav>

      {isMenuOpen && (
        <div
          id={mobileMenuId}
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-2 shadow-md md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={handleNavClick}
                      aria-current={isActive ? "page" : undefined}
                      className={`block rounded-lg px-3 py-3 text-base font-semibold transition ${
                        isActive
                          ? "bg-slate-100 text-blue-900"
                          : "text-slate-700 hover:bg-slate-100 hover:text-blue-900"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Suspense
              fallback={
                <div className="h-10 w-full rounded-full border border-slate-200 bg-slate-50" />
              }
            >
              <SearchInput className="w-full" />
            </Suspense>

            <Link
              href="/signin"
              onClick={handleNavClick}
              className="mt-2 inline-flex items-center justify-center bg-blue-950 px-5 py-3 text-base font-semibold text-white transition hover:bg-blue-800"
            >
              Sign In
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
