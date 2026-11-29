import {ArrowUpRight} from 'lucide-react';
import {useState} from 'react';
import {INDUSTRIES_LIST} from '../config/agencyConfig';

interface IndustriesSectionProps {
  onSelectIndustry: (industryName: string) => void;
}

export function IndustriesSection({onSelectIndustry}: IndustriesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="industries"
      className="border-b border-[#C8D0DA]/10 bg-[#070A12] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#087BFF]">
            Sector Expertise
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] text-balance">
            Industries We Develop Creative Campaigns For
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9BA6B5]">
            Every sector carries its own visual language and buyer expectations. Select an industry
            to start a tailored advertising brief.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {INDUSTRIES_LIST.map((industry, index) => {
            const hasImage = Boolean(industry.image && !failedImages[industry.id]);
            const isFeatureSpan = index === 0 || index === 5;

            return (
              <button
                key={industry.id}
                type="button"
                onClick={() => onSelectIndustry(industry.name)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C8D0DA]/12 bg-[#0B0F1A] text-left transition-colors duration-150 hover:border-[#087BFF]/60 cursor-pointer ${
                  isFeatureSpan ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                {/* Visual Top */}
                <div className="relative h-40 w-full overflow-hidden border-b border-[#C8D0DA]/10 bg-[#080D18]">
                  {hasImage ? (
                    <>
                      <img
                        src={industry.image}
                        alt={industry.imageAlt || industry.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({...prev, [industry.id]: true}))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0B0F1A] via-[#05070D]/30 to-transparent"
                      />
                    </>
                  ) : (
                    <div className="relative flex h-full w-full items-end bg-gradient-to-br from-[#0B152A] via-[#080C17] to-[#05070D] p-4">
                      <svg
                        viewBox="0 0 240 120"
                        className="absolute inset-0 h-full w-full opacity-40"
                        aria-hidden="true"
                      >
                        <line
                          x1="0"
                          y1="92"
                          x2="240"
                          y2="28"
                          stroke="#087BFF"
                          strokeOpacity="0.45"
                          strokeWidth="1"
                        />
                        <circle
                          cx="188"
                          cy="36"
                          r="28"
                          fill="none"
                          stroke="#C8D0DA"
                          strokeOpacity="0.22"
                          strokeWidth="1"
                        />
                      </svg>
                      <span className="relative z-10 font-mono text-xs text-[#087BFF] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-[#F8FAFC] group-hover:text-[#087BFF] transition-colors">
                        {industry.name}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9BA6B5] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#087BFF]" />
                    </div>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#9BA6B5]">
                      {industry.summary}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-[#C8D0DA]/10 pt-3 text-[11px] font-medium text-[#C8D0DA]">
                    {industry.focusFormats}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
