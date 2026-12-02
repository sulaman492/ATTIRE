import Image from "next/image";

export default function MoveDifferently() {
  return (
    <section className="w-full bg-[#ECEAE7] text-black overflow-hidden border-t border-black/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px] lg:min-h-[580px] xl:min-h-[640px]">
        {/* LEFT COLUMN: Text Content */}
        <div className="lg:col-span-5 flex flex-col justify-center px-8 sm:px-14 lg:px-14 xl:px-20 py-16 lg:py-20">
          <p className="text-xs sm:text-[13px] font-medium tracking-[0.22em] text-[#333333] uppercase mb-4 sm:mb-5">
            NEW SEASON
          </p>

          <h2
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-[78px] font-black leading-[0.88] tracking-[-0.02em] text-black uppercase mb-6 sm:mb-7"
            style={{
              fontFamily:
                '"Impact", "Bebas Neue", "Anton", "Arial Narrow", "Haettenschweiler", sans-serif-condensed, sans-serif',
            }}
          >
            <span className="block">MOVE</span>
            <span className="block">DIFFERENTLY</span>
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-[#262626] font-normal max-w-sm mb-8 sm:mb-10">
            Fresh styles for real life.
            <br />
            Built for wherever you&apos;re going.
          </p>

          <div className="flex items-center">
            <a
              href="#shop"
              className="inline-flex items-center justify-center gap-3 bg-black text-white px-7 sm:px-8 py-3.5 sm:py-4 text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase hover:bg-[#222222] transition-colors rounded-none w-fit group"
            >
              <span>EXPLORE COLLECTION</span>
              <span
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: Model Image */}
        <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[480px] lg:min-h-full overflow-hidden bg-[#dcd8d4]">
          <Image
            src="/mid.jpg"
            alt="New Season - Move Differently"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-[center_20%]"
          />
        </div>
      </div>
    </section>
  );
}
