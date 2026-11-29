import {ArrowRight, Film, Play} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {useState} from 'react';
import {AGENCY_BRAND, HERO_VISUAL} from '../config/agencyConfig';

interface HeroSectionProps {
  onExploreWork: () => void;
  onStartProject: () => void;
}

export function HeroSection({onExploreWork, onStartProject}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#C8D0DA]/10 bg-[#05070D]"
    >
      {/* Subtle architectural electric-blue ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[#087BFF]/12 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Proposition & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="mb-4 text-xs sm:text-sm font-medium tracking-wide text-[#C8D0DA]">
              {AGENCY_BRAND.positioning}
              <span aria-hidden="true" className="mx-2 text-[#087BFF]">
                ·
              </span>
              {AGENCY_BRAND.tagline}
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-[#F8FAFC] text-balance">
              TURN YOUR IDEAS INTO{' '}
              <span className="text-[#087BFF]">VISUAL IMPACT.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg font-medium leading-relaxed text-[#E2E8F0]">
              AI-Powered Creative Advertising That Makes Brands Stand Out.
            </p>

            <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#9BA6B5]">
              We transform products, brands and business ideas into engaging advertising experiences
              through creative direction, modern AI technology and cinematic visual storytelling.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#087BFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E8BFF] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>EXPLORE OUR WORK</span>
                <Play className="h-4 w-4 fill-current" />
              </button>

              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#C8D0DA]/25 bg-[#0B0F1A] px-6 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#087BFF]/70 hover:bg-[#10182B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>START YOUR PROJECT</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Dominant 16:9 Studio Visual */}
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, scale: 0.985}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden rounded-2xl border border-[#C8D0DA]/15 bg-[#0B0F1A]">
              {!imgError ? (
                <img
                  src={HERO_VISUAL.image}
                  alt={HERO_VISUAL.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1221] via-[#05070D] to-[#08244B] p-8 text-center">
                  <Film className="mb-3 h-10 w-10 text-[#087BFF]" />
                  <p className="font-display text-lg font-semibold text-[#F8FAFC]">
                    SAAD ADWORKS Creative Studio
                  </p>
                </div>
              )}

              {/* Measured scrim for crisp overlay legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#05070D]/90 via-[#05070D]/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-medium text-[#C8D0DA]">
                    Commercial Direction · AI Production
                  </p>
                  <p className="mt-1 font-display text-base sm:text-lg font-semibold text-[#F8FAFC]">
                    {AGENCY_BRAND.secondarySlogan}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#C8D0DA]/25 bg-[#05070D]/80 px-3.5 py-2 text-xs font-medium text-[#F8FAFC] backdrop-blur-sm hover:border-[#087BFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View Showreel Concepts</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#087BFF]" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Brand Pillar Row below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#C8D0DA]/12 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-sm font-semibold text-[#F8FAFC]">Product Commercials</p>
            <p className="mt-1 text-xs leading-relaxed text-[#9BA6B5]">
              Studio-lit macro product films built to showcase form, material, and precision.
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-[#F8FAFC]">AI-Powered Production</p>
            <p className="mt-1 text-xs leading-relaxed text-[#9BA6B5]">
              Bespoke visual environments and rapid concept direction powered by modern AI tools.
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-[#F8FAFC]">Brand Storytelling</p>
            <p className="mt-1 text-xs leading-relaxed text-[#9BA6B5]">
              Cohesive launch films and brand narratives crafted for clarity and recall.
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-[#F8FAFC]">Social-First Delivery</p>
            <p className="mt-1 text-xs leading-relaxed text-[#9BA6B5]">
              Native 16:9 widescreen, 4:5 feed, and 9:16 vertical cuts ready for modern channels.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
