"use client";

import { useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import TransitionLink from "./TransitionLink";

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrolledSnapshot() {
  return window.scrollY > 40;
}

function getScrolledServerSnapshot() {
  return false;
}

export default function Navbar() {
  const pathname = usePathname();
  const isHomeHero = pathname === "/";

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const scrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolledSnapshot,
    getScrolledServerSnapshot
  );

  const useHeroOverlay = isHomeHero && !scrolled;

  return (
    <nav
      className={`${
        isHomeHero ? "fixed top-0 left-0 right-0" : "sticky top-0 w-full"
      } z-50 transition-colors duration-200 ${
        useHeroOverlay
          ? "bg-transparent text-black"
          : "bg-[#ECEAE7]/95 text-black backdrop-blur-sm border-b border-black/5"
      }`}
    >
      <div className="relative flex h-[64px] sm:h-[72px] items-center justify-between px-6 sm:px-12">
        {/* LEFT: Hamburger Button */}
        <div className="flex items-center">
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen(!menuOpen);
              setSearchOpen(false);
            }}
            className="flex flex-col justify-center items-start gap-[5px] p-2 -ml-2 text-black transition-opacity hover:opacity-70 focus:outline-none cursor-pointer"
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <>
                <span className="w-[28px] h-[1.8px] bg-black block" />
                <span className="w-[28px] h-[1.8px] bg-black block" />
                <span className="w-[28px] h-[1.8px] bg-black block" />
              </>
            )}
          </button>
        </div>

        {/* CENTER: Logo */}
        <TransitionLink
          href="/"
          aria-label="ATTIRE home"
          className={`absolute -translate-x-1/2 text-[14px] sm:text-[15px] font-bold tracking-[0.22em] text-black uppercase transition-all duration-200 hover:opacity-75 select-none ${
            isHomeHero
              ? "left-1/2 min-[900px]:left-[27%] min-[1200px]:left-[28%]"
              : "left-1/2"
          }`}
        >
          ATTIRE
        </TransitionLink>

        {/* RIGHT: Search, Bag, Account */}
        <div
          className={`flex items-center gap-4 sm:gap-6 transition-colors duration-200 ${
            useHeroOverlay
              ? "text-black min-[900px]:text-white min-[900px]:drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
              : "text-black"
          }`}
        >
          {/* Search */}
          <button
            type="button"
            aria-label="Search"
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen(!searchOpen);
              setMenuOpen(false);
            }}
            className="p-1 text-current transition-opacity hover:opacity-70 focus:outline-none cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-[22px] w-[22px] sm:h-6 sm:w-6"
              aria-hidden="true"
            >
              <circle
                cx="11"
                cy="11"
                r="6.8"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M16 16L21 21"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {/* Shopping Bag */}
          <TransitionLink
            href="/cart"
            aria-label="Shopping bag"
            className="p-1 text-current transition-opacity hover:opacity-70 focus:outline-none"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-[22px] w-[22px] sm:h-6 sm:w-6"
              aria-hidden="true"
            >
              <path
                d="M5 8.5H19L20 20.5H4L5 8.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M8.5 8.5V6.2A3.5 3.5 0 0 1 15.5 6.2V8.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </TransitionLink>

          {/* Account */}
          <TransitionLink
            href="/login"
            aria-label="Account"
            className="p-1 text-current transition-opacity hover:opacity-70 focus:outline-none"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-[22px] w-[22px] sm:h-6 sm:w-6"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 6.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-6.2 11.8a8 8 0 0 1 12.4 0A7.96 7.96 0 0 1 12 20a7.96 7.96 0 0 1-6.2-1.7Z"
                clipRule="evenodd"
              />
            </svg>
          </TransitionLink>
        </div>
      </div>

      {/* Hamburger Menu Panel */}
      {menuOpen && (
        <div className="absolute left-6 sm:left-12 top-full z-50 mt-2 w-72 border border-black/15 bg-[#ECEAE7] p-6 text-black shadow-2xl backdrop-blur-md">
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-black/50 uppercase">
            EXPLORE ATTIRE
          </p>

          <div className="flex flex-col">
            {[
              { label: "Shop collection", href: "#shop" },
              { label: "New arrivals", href: "#new-arrivals" },
              { label: "Our story", href: "#story" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-black/10 py-3.5 text-sm font-medium text-black transition-colors hover:text-black/60"
              >
                {item.label}
              </a>
            ))}

            {/* Login */}
            <TransitionLink
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="border-b border-black/10 py-3.5 text-sm font-semibold text-black transition-colors hover:text-black/60"
            >
              Login / My Account →
            </TransitionLink>
          </div>
        </div>
      )}

      {/* Search Panel */}
      {searchOpen && (
        <form
          action="/search"
          method="GET"
          className="absolute right-6 sm:right-12 top-full z-50 mt-2 flex w-[min(380px,calc(100vw-32px))] items-center gap-3 border border-black/15 bg-[#ECEAE7] p-4 text-black shadow-2xl"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5 shrink-0 text-black/60"
            aria-hidden="true"
          >
            <circle
              cx="11"
              cy="11"
              r="6.8"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M16 16L21 21"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>

          <input
            autoFocus
            type="search"
            name="q"
            placeholder="Search the collection..."
            aria-label="Search products"
            className="min-w-0 flex-1 bg-transparent text-sm text-black outline-none placeholder:text-black/45"
          />

          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="text-lg text-black/60 hover:text-black cursor-pointer"
          >
            ×
          </button>
        </form>
      )}
    </nav>
  );
}