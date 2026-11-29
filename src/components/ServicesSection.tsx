import {ArrowRight, Check, Layers, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  SERVICE_CATEGORIES,
  type ServiceCategory,
  type ServiceItem,
} from '../config/agencyConfig';

interface ServicesSectionProps {
  activeCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
  onInquireService: (serviceLabel: string) => void;
}

export function ServicesSection({
  activeCategoryId,
  onSelectCategory,
  onInquireService,
}: ServicesSectionProps) {
  const enabledCategories = SERVICE_CATEGORIES.filter((cat) => cat.enabled);
  const [viewMode, setViewMode] = useState<'focused' | 'all'>('focused');
  const [selectedDetail, setSelectedDetail] = useState<{
    category: ServiceCategory;
    item: ServiceItem;
  } | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDetail(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentCategory =
    enabledCategories.find((c) => c.id === activeCategoryId) ?? enabledCategories[0];

  const categoriesToDisplay =
    viewMode === 'all' ? enabledCategories : currentCategory ? [currentCategory] : [];

  return (
    <section
      id="services"
      className="border-b border-[#C8D0DA]/10 bg-[#05070D] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#087BFF]">
              Advertising Capabilities Directory
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] text-balance">
              Complete Creative &amp; AI Advertising Services
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9BA6B5]">
              Explore creative production capabilities across product commercials, brand campaigns,
              AI-assisted video, and social media formats. Every scope is tailored to your exact
              deliverables.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-lg border border-[#C8D0DA]/15 bg-[#0B0F1A] p-1">
            <button
              type="button"
              onClick={() => setViewMode('focused')}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'focused'
                  ? 'bg-[#087BFF] text-white'
                  : 'text-[#C8D0DA] hover:text-white'
              }`}
            >
              By Category
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-[#087BFF] text-white'
                  : 'text-[#C8D0DA] hover:text-white'
              }`}
            >
              View All Directory
            </button>
          </div>
        </div>

        {/* Category Navigation Tabs */}
        {viewMode === 'focused' && (
          <div
            role="tablist"
            aria-label="Advertising service categories"
            className="mt-8 flex flex-wrap gap-2"
          >
            {enabledCategories.map((category) => {
              const isActive = category.id === currentCategory?.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  className={`rounded-lg border px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#087BFF] bg-[#087BFF]/15 text-[#F8FAFC]'
                      : 'border-[#C8D0DA]/12 bg-[#0B0F1A] text-[#9BA6B5] hover:border-[#C8D0DA]/30 hover:text-[#F8FAFC]'
                  }`}
                >
                  <span className="font-mono text-xs text-[#087BFF] mr-2 tabular-nums">
                    {category.code}.
                  </span>
                  {category.shortTitle}
                </button>
              );
            })}
          </div>
        )}

        {/* Active Category Blocks */}
        <div className="mt-10 space-y-14">
          {categoriesToDisplay.map((category) => {
            const activeItems = category.items.filter((item) => item.enabled);
            if (activeItems.length === 0) return null;

            const showCategoryImage = Boolean(category.image && !failedImages[category.id]);

            return (
              <div key={category.id} className="space-y-6">
                {/* Category Hero Banner */}
                <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-[#C8D0DA]/12 bg-[#0B0F1A] lg:grid-cols-12">
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                    <div>
                      <p className="font-mono text-xs font-medium text-[#087BFF] tabular-nums">
                        {category.code}. Category Overview
                        <span aria-hidden="true" className="mx-2 text-[#C8D0DA]/40">
                          ·
                        </span>
                        <span className="font-sans text-[#9BA6B5]">
                          {activeItems.length} Capabilities
                        </span>
                      </p>
                      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
                        {category.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#C8D0DA]">
                        {category.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onInquireService(category.title)}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#087BFF] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#1E8BFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Request {category.shortTitle}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <span className="text-xs text-[#9BA6B5]">
                        Modular scope · Adapted per project brief
                      </span>
                    </div>
                  </div>

                  <div className="relative min-h-[210px] border-t border-[#C8D0DA]/10 lg:col-span-5 lg:border-t-0 lg:border-l">
                    {showCategoryImage ? (
                      <>
                        <img
                          src={category.image}
                          alt={category.imageAlt || category.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({...prev, [category.id]: true}))
                          }
                          className="h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#05070D]/80 via-[#05070D]/20 to-transparent lg:bg-gradient-to-r lg:from-[#0B0F1A]/75 lg:via-transparent lg:to-transparent"
                        />
                      </>
                    ) : (
                      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0A1326] via-[#070B14] to-[#05070D] p-7">
                        <svg
                          viewBox="0 0 320 180"
                          className="absolute inset-0 h-full w-full opacity-35"
                          aria-hidden="true"
                        >
                          <defs>
                            <pattern
                              id={`grid-${category.id}`}
                              width="32"
                              height="32"
                              patternUnits="userSpaceOnUse"
                            >
                              <path
                                d="M 32 0 L 0 0 0 32"
                                fill="none"
                                stroke="#C8D0DA"
                                strokeOpacity="0.18"
                                strokeWidth="0.75"
                              />
                            </pattern>
                          </defs>
                          <rect width="320" height="180" fill={`url(#grid-${category.id})`} />
                          <circle cx="240" cy="70" r="64" fill="#087BFF" fillOpacity="0.18" />
                          <rect
                            x="44"
                            y="34"
                            width="110"
                            height="112"
                            rx="8"
                            fill="none"
                            stroke="#087BFF"
                            strokeOpacity="0.65"
                            strokeWidth="1.25"
                          />
                          <rect
                            x="96"
                            y="56"
                            width="124"
                            height="76"
                            rx="6"
                            fill="#0B1325"
                            fillOpacity="0.8"
                            stroke="#C8D0DA"
                            strokeOpacity="0.35"
                            strokeWidth="1"
                          />
                        </svg>
                        <div className="relative z-10 flex items-center gap-2 text-xs font-medium text-[#C8D0DA]">
                          <Layers className="h-4 w-4 text-[#087BFF]" />
                          <span>Art Direction &amp; Key Artwork</span>
                        </div>
                        <div className="relative z-10">
                          <p className="font-display text-lg font-semibold text-[#F8FAFC]">
                            {category.title}
                          </p>
                          <p className="mt-1 text-xs text-[#9BA6B5]">
                            Typography, lighting concepts, and promotional visual systems
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Individual Service Cards Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {activeItems.map((item, idx) => (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between rounded-xl border border-[#C8D0DA]/12 bg-[#0B0F1A]/85 p-5 transition-colors duration-150 hover:border-[#087BFF]/45"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#9BA6B5]">
                          <span className="font-mono text-[#087BFF] tabular-nums">
                            {category.code}.{String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{category.shortTitle}</span>
                        </div>

                        <h4 className="mt-2.5 font-display text-base sm:text-lg font-semibold text-[#F8FAFC]">
                          {item.title}
                        </h4>

                        <p className="mt-2 text-sm leading-relaxed text-[#9BA6B5]">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-[#C8D0DA]/10 pt-4">
                        <p className="text-xs text-[#C8D0DA]">
                          {item.deliverables.join(' · ')}
                        </p>

                        <div className="mt-4 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedDetail({category, item})}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087BFF] hover:text-[#4CA2FF] transition-colors cursor-pointer"
                          >
                            <span>Learn More</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onInquireService(`${category.title} — ${item.title}`)
                            }
                            className="text-xs font-medium text-[#C8D0DA] hover:text-white transition-colors cursor-pointer"
                          >
                            Select Service
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedDetail && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070D]/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedDetail(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-[#C8D0DA]/20 bg-[#0B0F1A] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDetail(null)}
              aria-label="Close service details"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C8D0DA]/15 text-[#C8D0DA] hover:border-[#087BFF] hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-xs font-medium text-[#087BFF]">
              {selectedDetail.category.code}. {selectedDetail.category.title}
            </p>
            <h3
              id="service-detail-title"
              className="mt-2 pr-8 font-display text-2xl font-bold text-[#F8FAFC]"
            >
              {selectedDetail.item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#C8D0DA]">
              {selectedDetail.item.summary}
            </p>

            <div className="mt-6 border-t border-[#C8D0DA]/12 pt-5">
              <p className="text-xs font-semibold tracking-wide text-[#9BA6B5]">
                Typical Project Deliverables
              </p>
              <ul className="mt-3 space-y-2.5">
                {selectedDetail.item.deliverables.map((deliv) => (
                  <li key={deliv} className="flex items-center gap-2.5 text-sm text-[#F8FAFC]">
                    <Check className="h-4 w-4 shrink-0 text-[#087BFF]" />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-[#9BA6B5]">
                Final production scope, video length, and format ratios are tailored during
                project consultation based on your specific requirements.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const label = `${selectedDetail.category.title} — ${selectedDetail.item.title}`;
                  setSelectedDetail(null);
                  onInquireService(label);
                }}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#087BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E8BFF] transition-colors cursor-pointer"
              >
                <span>Inquire About This Service</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedDetail(null)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#C8D0DA]/20 px-4 py-2.5 text-sm font-medium text-[#C8D0DA] hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
