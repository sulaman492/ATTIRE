interface FeatureItem {
  id: string;
  title: string;
  subtitle: string;
  icon: (props: { className?: string }) => React.JSX.Element;
}

const features: FeatureItem[] = [
  {
    id: "fast-delivery",
    title: "FAST DELIVERY",
    subtitle: "Quick & safe delivery",
    icon: ({ className }) => (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M3 7h15v14H3V7z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M18 11h6l4 5v5h-10v-10z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="8" cy="23" r="3" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="23" cy="23" r="3" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M11 23h9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "easy-returns",
    title: "EASY RETURNS",
    subtitle: "Within 15 days",
    icon: ({ className }) => (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M16 4l11 6v12l-11 6-11-6V10l11-6z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M16 4v12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M16 16l11-6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M16 16l-11-6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M11 19.5l5 2.5 5-2.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "quality-assured",
    title: "QUALITY ASSURED",
    subtitle: "Premium materials",
    icon: ({ className }) => (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M16 3l3.5 2 4-.5 2 3.5 3.5 2-.5 4 2 3.5-2 3.5.5 4-3.5 2-2 3.5-4-.5-3.5 2-3.5-2-4 .5-2-3.5-3.5-2 .5-4-2-3.5 2-3.5-.5-4 3.5-2 2-3.5 4 .5L16 3z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: "secure-payment",
    title: "SECURE PAYMENT",
    subtitle: "100% secure checkout",
    icon: ({ className }) => (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M10 13V9a6 6 0 0 1 12 0v4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="6"
          y="13"
          width="20"
          height="15"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M13.5 19l2.5 2.5 2.5-2.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 21.5v3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function FeaturesBar() {
  return (
    <section className="w-full bg-[#ECEAE7] text-black border-y border-black/15 py-8 sm:py-10 px-6 sm:px-10 lg:px-14">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-0">
        {features.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className={`flex items-center gap-4 sm:gap-5 ${
                index !== 0 ? "lg:pl-8 xl:pl-10" : ""
              } ${
                index !== features.length - 1
                  ? "lg:pr-8 xl:pr-10 lg:border-r lg:border-black/15"
                  : ""
              }`}
            >
              <Icon className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 text-black" />
              <div className="flex flex-col justify-center min-w-0">
                <h4 className="text-[12px] sm:text-[13px] font-bold tracking-[0.08em] text-black uppercase font-sans">
                  {item.title}
                </h4>
                <p className="text-[11px] sm:text-[12px] text-[#555555] font-normal leading-tight mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
