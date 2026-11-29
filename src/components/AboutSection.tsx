import {ArrowRight} from 'lucide-react';
import {AGENCY_BRAND} from '../config/agencyConfig';
import {BrandLogo} from './BrandLogo';

const APPROACH_PILLARS = [
  {
    number: '01',
    title: 'Creative Advertising Concepts',
    description:
      'Every project begins with a distinct visual idea engineered to make your product or brand immediately recognizable.',
  },
  {
    number: '02',
    title: 'AI-Powered Visual Production',
    description:
      'We harness modern AI generation workflows alongside human creative direction to craft scenes without traditional studio limits.',
  },
  {
    number: '03',
    title: 'Cinematic Storytelling',
    description:
      'Intentional pacing, atmospheric lighting, and widescreen framing elevate everyday brand messages into memorable films.',
  },
  {
    number: '04',
    title: 'Product-Focused Presentation',
    description:
      'Products are staged with meticulous attention to silhouette, surface texture, and functional clarity.',
  },
  {
    number: '05',
    title: 'Brand Promotional Content',
    description:
      'Cohesive launch campaigns and brand films aligned tightly with your visual identity and commercial goals.',
  },
  {
    number: '06',
    title: 'Digital Advertising Creativity',
    description:
      'Multi-format assets tailored for web hero placements, YouTube, Instagram Reels, TikTok, and paid social feeds.',
  },
];

interface AboutSectionProps {
  onStartProject: () => void;
}

export function AboutSection({onStartProject}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="border-b border-[#C8D0DA]/10 bg-[#070A12] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Brand Story & Positioning */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#C8D0DA]/12 bg-[#0B0F1A] p-7 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#087BFF]">
                About SAAD ADWORKS
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC] text-balance">
                Transforming products, brands, and business ideas into compelling visual experiences.
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#C8D0DA]">
                SAAD ADWORKS is a modern AI-powered creative advertising agency built around a simple
                belief: great advertising makes people stop, feel, and remember.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#9BA6B5]">
                Whether you are introducing a flagship product, refreshing a brand narrative, or
                launching digital ad creatives across social platforms, we combine human creative
                direction with modern AI production tools to turn concepts into polished visual
                storytelling.
              </p>
            </div>

            <div className="mt-8 border-t border-[#C8D0DA]/12 pt-6">
              <div className="flex items-center justify-between gap-4">
                <BrandLogo size="md" showWordmark={false} />
                <div className="text-right">
                  <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                    {AGENCY_BRAND.tagline}
                  </p>
                  <p className="text-xs text-[#9BA6B5]">{AGENCY_BRAND.secondarySlogan}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onStartProject}
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#087BFF]/45 bg-[#087BFF]/10 px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:bg-[#087BFF] transition-colors duration-150 cursor-pointer"
              >
                <span>Discuss Your Creative Brief</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right: Our Six-Pillar Creative Approach */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-6">
              <p className="text-xs font-medium text-[#9BA6B5]">Our Creative Approach</p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F8FAFC]">
                Built for visual clarity, commercial focus, and modern formats
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {APPROACH_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="rounded-xl border border-[#C8D0DA]/12 bg-[#0B0F1A]/75 p-5 transition-colors duration-150 hover:border-[#087BFF]/40"
                >
                  <p className="font-mono text-xs font-medium text-[#087BFF] tabular-nums">
                    {pillar.number}.
                  </p>
                  <h4 className="mt-2 font-display text-base font-semibold text-[#F8FAFC]">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#9BA6B5]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
