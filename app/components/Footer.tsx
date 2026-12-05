import Link from "next/link";

const displayFont = {
  fontFamily:
    '"Impact", "Bebas Neue", "Anton", "Arial Narrow", "Haettenschweiler", sans-serif-condensed, sans-serif',
};

const footerLinks = [
  { label: "Shop", href: "#shop" },
  { label: "Login", href: "/login" },
  { label: "Sign Up", href: "/signup" },
  { label: "Shipping & Returns", href: "/" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#111111] text-[#ECEAE7] border-t border-black overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 sm:pt-16 lg:pt-20 pb-8 sm:pb-10">
        {/* TOP EDITORIAL STATEMENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-12 sm:pb-16">
          <div className="lg:col-span-7">
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.26em] text-[#999999] uppercase mb-4 sm:mb-5">
              ATTIRE / EST. 2026
            </p>

            <h2
              className="text-6xl sm:text-7xl lg:text-[84px] xl:text-[96px] font-black leading-[0.86] tracking-[-0.02em] text-[#ECEAE7] uppercase"
              style={displayFont}
            >
              <span className="block">OWN</span>
              <span className="block">YOUR</span>
              <span className="block">LOOK.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end">
            <div className="max-w-sm w-full">
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#999999] mb-7 sm:mb-8">
                Made for everyday movement. Simple forms, strong graphics and
                pieces designed to stand out.
              </p>

              <Link
                href="#shop"
                className="group inline-flex items-center justify-center gap-3 bg-[#ECEAE7] text-[#111111] px-7 sm:px-8 py-3.5 sm:py-4 text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase hover:bg-white transition-colors rounded-none w-fit"
              >
                <span>SHOP COLLECTION</span>
                <span
                  className="transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* MONUMENTAL WORDMARK */}
        <div className="w-full border-y border-white/15 py-4 sm:py-5 overflow-hidden">
          <p
            className="text-[22vw] sm:text-[18.5vw] lg:text-[17vw] xl:text-[230px] font-black leading-[0.78] tracking-[-0.04em] text-[#ECEAE7] uppercase whitespace-nowrap select-none text-center"
            style={displayFont}
          >
            ATTIRE
          </p>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-6 sm:pt-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 text-[11px] font-semibold tracking-[0.14em] uppercase">
          <p className="text-[#999999]">© {year} ATTIRE</p>

          <nav
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
            aria-label="Footer navigation"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[#ECEAE7] hover:text-white/70 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="text-[#999999] tracking-[0.18em]">WEAR IT YOUR WAY.</p>
        </div>
      </div>
    </footer>
  );
}
