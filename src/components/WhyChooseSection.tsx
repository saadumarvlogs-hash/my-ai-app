import {WHY_CHOOSE_ITEMS} from '../config/agencyConfig';

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="border-b border-[#C8D0DA]/10 bg-[#070A12] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#087BFF]">
            Why Choose SAAD ADWORKS
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] text-balance">
            Focused Creative Direction Built for Modern Brands
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9BA6B5]">
            No inflated claims—just disciplined visual craft, thoughtful AI integration, and
            clear collaboration around your product and commercial goals.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-[#C8D0DA]/12 bg-[#0B0F1A] p-6 transition-colors duration-150 hover:border-[#087BFF]/45"
            >
              <p className="font-mono text-xs font-medium text-[#087BFF] tabular-nums">
                {item.number}.
              </p>
              <h3 className="mt-3 font-display text-lg font-semibold text-[#F8FAFC]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9BA6B5]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
