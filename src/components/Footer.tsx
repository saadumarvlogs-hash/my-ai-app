import {Lock} from 'lucide-react';
import {
  AGENCY_BRAND,
  AGENCY_CONTACT_CONFIG,
  SERVICE_CATEGORIES,
  SOCIAL_CHANNELS,
} from '../config/agencyConfig';
import {BrandLogo} from './BrandLogo';
import {FacebookIcon, InstagramIcon, TikTokIcon} from './SocialIcons';

interface FooterProps {
  onSelectServiceCategory: (categoryId: string) => void;
  onOpenAdminPortal: () => void;
}

export function Footer({onSelectServiceCategory, onOpenAdminPortal}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const enabledCategories = SERVICE_CATEGORIES.filter((c) => c.enabled);

  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const renderIcon = (id: 'instagram' | 'tiktok' | 'facebook') => {
    if (id === 'instagram') return <InstagramIcon className="h-4 w-4" />;
    if (id === 'tiktok') return <TikTokIcon className="h-4 w-4" />;
    return <FacebookIcon className="h-4 w-4" />;
  };

  return (
    <footer className="border-t border-[#C8D0DA]/12 bg-[#04060B]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-block"
            >
              <BrandLogo size="lg" showWordmark />
            </a>

            <p className="mt-4 font-display text-xs font-semibold tracking-wider text-[#087BFF]">
              {AGENCY_BRAND.tagline}
            </p>
            <p className="mt-1 text-xs font-medium text-[#C8D0DA]">
              {AGENCY_BRAND.secondarySlogan}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9BA6B5]">
              AI-powered creative advertising agency transforming products, brands, and business
              ideas into cinematic commercial video and digital campaign visuals.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9BA6B5]">
              {[
                {label: 'Home', href: '#home'},
                {label: 'About Us', href: '#about'},
                {label: 'Services', href: '#services'},
                {label: 'Industries', href: '#industries'},
                {label: 'Portfolio', href: '#portfolio'},
                {label: 'Why Choose Us', href: '#why-choose-us'},
                {label: 'Contact', href: '#contact'},
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="hover:text-[#F8FAFC] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
              Advertising Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9BA6B5]">
              {enabledCategories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectServiceCategory(cat.id);
                      scrollToSection('#services');
                    }}
                    className="text-left hover:text-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders & Social Media */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
              Contact &amp; Social
            </h3>

            <div className="mt-4 space-y-2.5 text-sm text-[#9BA6B5]">
              <p>
                Email:{' '}
                {AGENCY_CONTACT_CONFIG.businessEmail ? (
                  <a
                    href={`mailto:${AGENCY_CONTACT_CONFIG.businessEmail}`}
                    className="text-[#F8FAFC] hover:text-[#087BFF]"
                  >
                    {AGENCY_CONTACT_CONFIG.businessEmail}
                  </a>
                ) : (
                  <span className="text-[#64748B]">Configure in agencyConfig.ts</span>
                )}
              </p>
              <p>
                WhatsApp:{' '}
                {AGENCY_CONTACT_CONFIG.whatsappDisplay || AGENCY_CONTACT_CONFIG.whatsappNumber ? (
                  <span className="text-[#F8FAFC]">
                    {AGENCY_CONTACT_CONFIG.whatsappDisplay ||
                      AGENCY_CONTACT_CONFIG.whatsappNumber}
                  </span>
                ) : (
                  <span className="text-[#64748B]">Configure in agencyConfig.ts</span>
                )}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {SOCIAL_CHANNELS.map((social) =>
                social.configured && social.url.startsWith('https://') ? (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name} ${social.handle}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#C8D0DA]/15 bg-[#0B0F1A] px-3 py-2 text-xs font-medium text-[#C8D0DA] hover:border-[#087BFF] hover:text-white transition-colors"
                  >
                    <span className="text-[#087BFF]">{renderIcon(social.id)}</span>
                    <span>{social.handle}</span>
                  </a>
                ) : (
                  <a
                    key={social.id}
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#contact');
                    }}
                    title={social.configNote}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#C8D0DA]/15 bg-[#0B0F1A] px-3 py-2 text-xs font-medium text-[#9BA6B5] hover:border-[#C8D0DA]/35 hover:text-white transition-colors"
                  >
                    <span className="text-[#087BFF]">{renderIcon(social.id)}</span>
                    <span>{social.handle}</span>
                  </a>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Protected Portal Entry */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#C8D0DA]/10 pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {AGENCY_BRAND.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={onOpenAdminPortal}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9BA6B5] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <Lock className="h-3.5 w-3.5 text-[#087BFF]" />
            <span>Agency Inquiry Portal</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
