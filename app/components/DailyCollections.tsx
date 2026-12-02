import Image from "next/image";

interface DailyItem {
  id: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  image: string;
}

const collections: DailyItem[] = [
  {
    id: "wake-up",
    title: "WAKE UP",
    description: "Soft, considered pieces for slow starts and quiet days at home.",
    cta: "SHOP WAKE UP",
    href: "#shop",
    image: "/DailyCollection/offduty2.jpg",
  },
  {
    id: "show-up",
    title: "SHOW UP",
    description: "Refined essentials that move effortlessly from the office to everything after.",
    cta: "SHOP SHOW UP",
    href: "#shop",
    image: "/DailyCollection/offduty.jpg",
  },
  {
    id: "go-out",
    title: "GO OUT",
    description: "Elevated evening looks made for dinners, celebrations and late nights.",
    cta: "SHOP GO OUT",
    href: "#shop",
    image: "/DailyCollection/offduty3.jpg",
  },
];

export default function DailyCollections() {
  return (
    <section className="w-full bg-[#111111] text-white py-8 sm:py-10 px-6 sm:px-10 lg:px-14 border-t border-black">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-center">
        {collections.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 sm:gap-5 group cursor-pointer"
          >
            {/* Square/Portrait Image Thumbnail */}
            <div className="relative w-[88px] sm:w-[98px] lg:w-[108px] h-[108px] sm:h-[118px] lg:h-[128px] shrink-0 overflow-hidden bg-[#1f1f1f]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100px, 120px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Text & Link */}
            <div className="flex flex-col justify-center min-w-0">
              <h3 className="text-sm sm:text-[15px] font-bold tracking-[0.08em] text-white uppercase font-sans">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-[12.5px] leading-[1.45] text-[#999999] font-normal line-clamp-2 max-w-[210px] sm:max-w-[240px]">
                {item.description}
              </p>
              <a
                href={item.href}
                className="mt-3 inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold tracking-[0.14em] text-white uppercase group-hover:text-white/80 transition-colors w-fit"
              >
                <span>{item.cta}</span>
                <span
                  className="transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
