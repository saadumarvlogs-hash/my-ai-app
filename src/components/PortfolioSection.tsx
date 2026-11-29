import {ArrowRight, Film, Play, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../config/agencyConfig';

interface PortfolioSectionProps {
  onCommissionConcept: (project: PortfolioProject) => void;
}

export function PortfolioSection({onCommissionConcept}: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All Work');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visibleProjects =
    selectedCategory === 'All Work'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="portfolio"
      className="border-b border-[#C8D0DA]/10 bg-[#05070D] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#087BFF]">
              Showreel &amp; Creative Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] text-balance">
              Featured Commercial &amp; AI Concept Reel
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9BA6B5]">
              Preview commercial formats and creative direction styles. Demonstration entries below
              are clearly marked as sample concept work and support direct MP4 or hosted video
              playback once media links are attached.
            </p>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = category === selectedCategory;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#087BFF] bg-[#087BFF] text-white'
                    : 'border-[#C8D0DA]/12 bg-[#0B0F1A] text-[#C8D0DA] hover:border-[#C8D0DA]/30 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => {
            const isHeroTile = selectedCategory === 'All Work' && index === 0;
            const imgBroken = Boolean(failedImages[project.id]);

            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#C8D0DA]/12 bg-[#0B0F1A] transition-colors duration-150 hover:border-[#087BFF]/55 ${
                  isHeroTile ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Video Thumbnail Frame */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="relative aspect-video w-full overflow-hidden bg-[#070B14] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087BFF]"
                  aria-label={`Open preview for ${project.title}`}
                >
                  {!imgBroken ? (
                    <img
                      src={project.posterImage}
                      alt={project.posterAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({...prev, [project.id]: true}))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1221] to-[#05070D] p-6">
                      <Film className="h-8 w-8 text-[#087BFF]" />
                      <span className="mt-2 text-xs text-[#C8D0DA]">{project.title}</span>
                    </div>
                  )}

                  {/* Measured contrast scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#05070D]/85 via-[#05070D]/20 to-transparent"
                  />

                  {/* Center Play Trigger */}
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#05070D]/75 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 group-hover:border-[#087BFF] group-hover:bg-[#087BFF]">
                    <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                  </span>

                  {/* Clean bottom metadata bar */}
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 py-3 text-xs text-[#E2E8F0]">
                    <span className="font-medium">
                      {project.isSampleConcept ? project.labelNote : 'Client Production'}
                    </span>
                    <span className="font-mono tabular-nums text-[#C8D0DA]">
                      {project.duration}
                    </span>
                  </div>
                </button>

                {/* Project Info */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p className="text-xs font-medium text-[#087BFF]">
                      {project.category}
                      <span aria-hidden="true" className="mx-2 text-[#C8D0DA]/40">
                        ·
                      </span>
                      <span className="text-[#9BA6B5]">{project.format}</span>
                    </p>
                    <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-[#F8FAFC]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9BA6B5]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#C8D0DA]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F8FAFC] hover:text-[#087BFF] transition-colors cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 text-[#087BFF]" />
                      <span>
                        {project.videoUrl ? 'Watch Video' : 'Open Concept Player'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onCommissionConcept(project)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#C8D0DA] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Request Similar</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Video & Concept Lightbox Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070D]/90 p-4 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#C8D0DA]/20 bg-[#0B0F1A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#C8D0DA]/12 px-5 py-4">
              <div>
                <p className="text-xs font-medium text-[#087BFF]">
                  {activeProject.category}
                  <span aria-hidden="true" className="mx-2 text-[#C8D0DA]/40">
                    ·
                  </span>
                  <span className="text-[#C8D0DA]">{activeProject.labelNote}</span>
                </p>
                <h3
                  id="portfolio-lightbox-title"
                  className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC]"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close video lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C8D0DA]/15 text-[#C8D0DA] hover:border-[#087BFF] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Video Player Area */}
            <div className="relative aspect-video w-full bg-[#05070D]">
              {activeProject.videoUrl &&
              (/^(https?:\/\/|\/[^/])/i.test(activeProject.videoUrl.trim())) ? (
                activeProject.videoUrl.includes('youtube.com') ||
                activeProject.videoUrl.includes('youtu.be') ||
                activeProject.videoUrl.includes('vimeo.com') ? (
                  <iframe
                    src={activeProject.videoUrl.trim()}
                    title={activeProject.title}
                    className="h-full w-full"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={activeProject.videoUrl.trim()}
                    poster={activeProject.posterImage}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-contain"
                  />
                )
              ) : (
                <div className="relative h-full w-full">
                  <img
                    src={activeProject.posterImage}
                    alt={activeProject.posterAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover opacity-80"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#05070D]/95 via-[#05070D]/45 to-[#05070D]/40"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="max-w-md rounded-xl border border-[#C8D0DA]/20 bg-[#05070D]/85 p-5 backdrop-blur-md">
                      <p className="font-display text-base font-semibold text-[#F8FAFC]">
                        Concept Frame Preview
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#C8D0DA]">
                        This slot is ready for your MP4 or hosted commercial video. Add a video
                        path or URL to{' '}
                        <span className="font-mono text-[#087BFF]">videoUrl</span> for{' '}
                        <span className="text-white">{activeProject.id}</span> inside{' '}
                        <span className="font-mono text-[#C8D0DA]">
                          src/config/agencyConfig.ts
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Creative Direction Breakdown */}
            <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="text-xs font-semibold text-[#9BA6B5]">Creative Treatment</p>
                <p className="mt-2 text-sm leading-relaxed text-[#C8D0DA]">
                  {activeProject.summary}
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-[#9BA6B5]">
                  {activeProject.creativeApproach.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#087BFF]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[#C8D0DA]/12 bg-[#070B14] p-4 md:col-span-5">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#9BA6B5]">Classification</span>
                    <span className="font-medium text-[#F8FAFC]">{activeProject.labelNote}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#9BA6B5]">Format Specs</span>
                    <span className="font-medium text-[#F8FAFC]">{activeProject.format}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#9BA6B5]">Runtime</span>
                    <span className="font-mono tabular-nums text-[#F8FAFC]">
                      {activeProject.duration}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const proj = activeProject;
                    setActiveProject(null);
                    onCommissionConcept(proj);
                  }}
                  className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#087BFF] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1E8BFF] transition-colors cursor-pointer"
                >
                  <span>Commission Similar Concept</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
