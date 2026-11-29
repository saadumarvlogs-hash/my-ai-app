import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {useEffect, useRef, useState, type FormEvent} from 'react';
import {
  AGENCY_CONTACT_CONFIG,
  INQUIRY_BUDGET_OPTIONS,
  INQUIRY_PROJECT_TYPES,
  INQUIRY_VIDEO_FORMATS,
  SERVICE_CATEGORIES,
  SOCIAL_CHANNELS,
} from '../config/agencyConfig';
import {FacebookIcon, InstagramIcon, TikTokIcon} from './SocialIcons';

interface SystemStatus {
  smtpConfigured: boolean;
  agencyEmailConfigured: boolean;
  storageMode: string;
  missingEmailEnvVars: string[];
}

interface InquiryFormState {
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  country: string;
  serviceCategory: string;
  projectType: string;
  description: string;
  videoFormat: string;
  budget: string;
  additionalRequirements: string;
  companyWebsite: string; // honeypot
}

interface SubmissionReceipt {
  inquiryId: string;
  createdAt: string;
  emailSent: boolean;
  emailStatus: 'sent' | 'not_configured' | 'failed';
  emailDetail: string;
}

interface ContactInquirySectionProps {
  preselectedService?: string;
  preselectedProjectNote?: string;
  focusTrigger?: number;
}

const INITIAL_FORM: InquiryFormState = {
  fullName: '',
  businessName: '',
  email: '',
  whatsapp: '',
  country: '',
  serviceCategory: '',
  projectType: '',
  description: '',
  videoFormat: '',
  budget: '',
  additionalRequirements: '',
  companyWebsite: '',
};

export function ContactInquirySection({
  preselectedService,
  preselectedProjectNote,
  focusTrigger,
}: ContactInquirySectionProps) {
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [systemStatus, setSystemStatus] = useState<SystemStatus | null>(null);
  const [facebookNotice, setFacebookNotice] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const enabledCategories = SERVICE_CATEGORIES.filter((cat) => cat.enabled);

  useEffect(() => {
    let active = true;
    fetch('/api/system/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SystemStatus | null) => {
        if (active && data) {
          setSystemStatus(data);
        }
      })
      .catch(() => {
        // Ignore silent status probe error; form submission still performs real check
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({...prev, serviceCategory: preselectedService}));
      setFieldErrors((prev) => ({...prev, serviceCategory: ''}));
      setReceipt(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedProjectNote) {
      setForm((prev) => ({
        ...prev,
        description: prev.description ? prev.description : preselectedProjectNote,
      }));
      setReceipt(null);
    }
  }, [preselectedProjectNote]);

  useEffect(() => {
    if (focusTrigger && focusTrigger > 0) {
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 350);
    }
  }, [focusTrigger]);

  const validateClientForm = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Full name is required.';
    }
    if (form.businessName.trim().length < 1) {
      errors.businessName = 'Business or brand name is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.whatsapp.replace(/[^\d+]/g, '').length < 6) {
      errors.whatsapp = 'Please enter a valid WhatsApp number with country code.';
    }
    if (form.country.trim().length < 2) {
      errors.country = 'Please enter your country.';
    }
    if (!form.serviceCategory) {
      errors.serviceCategory = 'Please select a required advertising service.';
    }
    if (!form.projectType) {
      errors.projectType = 'Please select a project type.';
    }
    if (form.description.trim().length < 15) {
      errors.description = 'Please describe your project (minimum 15 characters).';
    }
    if (!form.videoFormat) {
      errors.videoFormat = 'Please choose a preferred video format.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const errors = validateClientForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data?.saved) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data?.error ||
            'Your project inquiry could not be saved or delivered. Please review your details and try again.',
        );
        return;
      }

      setReceipt({
        inquiryId: data.inquiryId,
        createdAt: data.createdAt,
        emailSent: Boolean(data.emailSent),
        emailStatus: data.emailDelivery?.status ?? 'not_configured',
        emailDetail: data.emailDelivery?.detail ?? '',
      });
      setForm(INITIAL_FORM);
    } catch {
      setSubmitError(
        'Network error: could not reach the SAAD ADWORKS inquiry server. Please verify your connection and try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = <K extends keyof InquiryFormState>(key: K, value: InquiryFormState[K]) => {
    setForm((prev) => ({...prev, [key]: value}));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = {...prev};
        delete next[key];
        return next;
      });
    }
  };

  const cleanWhatsappDigits = AGENCY_CONTACT_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  const whatsappConfigured = cleanWhatsappDigits.length >= 7;
  const whatsappHref = whatsappConfigured
    ? `https://wa.me/${cleanWhatsappDigits}?text=${encodeURIComponent(
        AGENCY_CONTACT_CONFIG.whatsappDefaultMessage,
      )}`
    : '';

  const emailConfigured = Boolean(AGENCY_CONTACT_CONFIG.businessEmail.trim());

  const renderSocialIcon = (id: 'instagram' | 'tiktok' | 'facebook') => {
    if (id === 'instagram') return <InstagramIcon className="h-4 w-4" />;
    if (id === 'tiktok') return <TikTokIcon className="h-4 w-4" />;
    return <FacebookIcon className="h-4 w-4" />;
  };

  return (
    <section id="contact" className="bg-[#05070D] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-[#087BFF]">
            Contact &amp; Project Briefing
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC] text-balance">
            LET&apos;S CREATE SOMETHING EXTRAORDINARY.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#C8D0DA]">
            Have a product, brand or creative idea in mind? Let&apos;s discuss how SAAD ADWORKS
            can transform it into a compelling advertising experience.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Channels & Honest Configuration Status */}
          <div className="space-y-6 lg:col-span-4">
            {/* Email Contact */}
            <div className="rounded-2xl border border-[#C8D0DA]/12 bg-[#0B0F1A] p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#087BFF]/35 bg-[#087BFF]/10 text-[#087BFF]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                    Direct Email Contact
                  </h3>
                  <p className="text-xs text-[#9BA6B5]">Business &amp; campaign inquiries</p>
                </div>
              </div>

              {emailConfigured ? (
                <a
                  href={`mailto:${AGENCY_CONTACT_CONFIG.businessEmail}`}
                  className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center rounded-lg border border-[#C8D0DA]/20 bg-[#070B14] px-4 py-2 text-sm font-medium text-[#F8FAFC] hover:border-[#087BFF] transition-colors"
                >
                  {AGENCY_CONTACT_CONFIG.businessEmail}
                </a>
              ) : (
                <div className="mt-4 rounded-xl border border-[#C8D0DA]/10 bg-[#070B14] p-4 text-xs leading-relaxed text-[#9BA6B5]">
                  <p className="font-medium text-[#C8D0DA]">
                    Business email placeholder active
                  </p>
                  <p className="mt-1">
                    Add your official email in{' '}
                    <span className="font-mono text-[#087BFF]">src/config/agencyConfig.ts</span>{' '}
                    (<span className="font-mono">businessEmail</span>) and set{' '}
                    <span className="font-mono">AGENCY_INQUIRY_EMAIL</span> in server settings to
                    enable direct mailto and email alerts.
                  </p>
                </div>
              )}
            </div>

            {/* WhatsApp Click-to-Chat */}
            <div className="rounded-2xl border border-[#C8D0DA]/12 bg-[#0B0F1A] p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#087BFF]/35 bg-[#087BFF]/10 text-[#087BFF]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                    WhatsApp Consultation
                  </h3>
                  <p className="text-xs text-[#9BA6B5]">Direct messaging for project scoping</p>
                </div>
              </div>

              {whatsappConfigured ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#087BFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E8BFF] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    Chat on WhatsApp
                    {AGENCY_CONTACT_CONFIG.whatsappDisplay
                      ? ` (${AGENCY_CONTACT_CONFIG.whatsappDisplay})`
                      : ''}
                  </span>
                </a>
              ) : (
                <div className="mt-4 rounded-xl border border-[#C8D0DA]/10 bg-[#070B14] p-4 text-xs leading-relaxed text-[#9BA6B5]">
                  <p className="font-medium text-[#C8D0DA]">
                    WhatsApp number awaiting configuration
                  </p>
                  <p className="mt-1">
                    Enter your official WhatsApp number in{' '}
                    <span className="font-mono text-[#087BFF]">src/config/agencyConfig.ts</span>{' '}
                    (<span className="font-mono">whatsappNumber</span>) to activate one-click
                    WhatsApp chat.
                  </p>
                </div>
              )}
            </div>

            {/* Official Social Channels */}
            <div className="rounded-2xl border border-[#C8D0DA]/12 bg-[#0B0F1A] p-6">
              <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                Official Social Media
              </h3>
              <p className="mt-1 text-xs text-[#9BA6B5]">
                Follow SAAD ADWORKS creative releases and campaign updates.
              </p>

              <div className="mt-4 space-y-2.5">
                {SOCIAL_CHANNELS.map((channel) =>
                  channel.configured && channel.url.startsWith('https://') ? (
                    <a
                      key={channel.id}
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#C8D0DA]/12 bg-[#070B14] px-4 py-2.5 text-sm text-[#F8FAFC] hover:border-[#087BFF]/60 transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[#087BFF]">{renderSocialIcon(channel.id)}</span>
                        <span className="font-medium">{channel.name}</span>
                      </span>
                      <span className="text-xs text-[#9BA6B5]">{channel.handle}</span>
                    </a>
                  ) : (
                    <div key={channel.id}>
                      <button
                        type="button"
                        onClick={() => setFacebookNotice((prev) => !prev)}
                        className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[#C8D0DA]/12 bg-[#070B14] px-4 py-2.5 text-sm text-[#C8D0DA] hover:border-[#C8D0DA]/30 transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-[#087BFF]">{renderSocialIcon(channel.id)}</span>
                          <span className="font-medium">{channel.name}</span>
                        </span>
                        <span className="text-xs text-[#9BA6B5]">{channel.handle}</span>
                      </button>
                      {facebookNotice && channel.configNote && (
                        <p className="mt-2 px-1 text-xs text-[#9BA6B5]">{channel.configNote}</p>
                      )}
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Honest Inquiry Delivery Status */}
            <div className="rounded-2xl border border-[#C8D0DA]/12 bg-[#0B0F1A] p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#F8FAFC]">
                <ShieldCheck className="h-4 w-4 text-[#087BFF]" />
                <span>Inquiry Delivery Status</span>
              </div>
              {systemStatus ? (
                <div className="mt-3 space-y-2 text-xs leading-relaxed text-[#9BA6B5]">
                  <p className="text-[#C8D0DA]">
                    Server inquiry inbox: <span className="text-[#F8FAFC]">Active</span> (all
                    validated submissions are stored securely for agency review).
                  </p>
                  {systemStatus.smtpConfigured ? (
                    <p className="text-[#C8D0DA]">
                      Email forwarding: <span className="text-emerald-400">Connected</span> via
                      configured SMTP credentials.
                    </p>
                  ) : (
                    <p>
                      Email forwarding:{' '}
                      <span className="text-amber-300">Not yet configured</span>. To send email
                      notifications automatically, configure{' '}
                      <span className="font-mono text-[#C8D0DA]">
                        {systemStatus.missingEmailEnvVars.join(', ')}
                      </span>{' '}
                      in server environment variables.
                    </p>
                  )}
                </div>
              ) : (
                <p className="mt-2 text-xs text-[#9BA6B5]">
                  Checking server delivery configuration...
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Complete 11-Field Client Project Inquiry Form */}
          <div className="rounded-2xl border border-[#C8D0DA]/15 bg-[#0B0F1A] p-6 sm:p-8 lg:col-span-8">
            <div className="border-b border-[#C8D0DA]/12 pb-5">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                Client Project Inquiry Form
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#9BA6B5]">
                Share your brand, product, and preferred advertising format. Fields marked with *
                are required.
              </p>
            </div>

            {receipt && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border border-emerald-500/35 bg-emerald-950/35 p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div className="space-y-1.5">
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      Thank you for contacting SAAD ADWORKS. Your project inquiry has been received.
                    </p>
                    <p className="text-xs text-[#C8D0DA]">
                      Reference ID:{' '}
                      <span className="font-mono text-white">{receipt.inquiryId}</span>
                      <span aria-hidden="true" className="mx-2 text-[#C8D0DA]/40">
                        ·
                      </span>
                      Saved to the agency inquiry inbox.
                    </p>
                    {!receipt.emailSent && receipt.emailDetail && (
                      <p className="text-xs text-amber-200/90">{receipt.emailDetail}</p>
                    )}
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="mt-2 inline-block text-xs font-semibold text-[#087BFF] hover:text-[#4CA2FF] cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mt-6 flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-950/35 p-4 text-sm text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Anti-spam honeypot field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="companyWebsite">Company Website</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.companyWebsite}
                  onChange={(e) => updateField('companyWebsite', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* 1. Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold text-[#E2E8F0]"
                  >
                    1. Full Name *
                  </label>
                  <input
                    ref={nameInputRef}
                    id="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-lg border border-[#C8D0DA]/20 bg-[#05070D] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#087BFF] focus:outline-none"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.fullName}</p>
                  )}
                </div>

                {/* 2. Business or Brand Name */}
                <div>
                  <label
                    htmlFor="businessName"
                    className="block text-xs font-semibold text-[#E2E8F0]"
                  >
                    2. Business or Brand Name *
                  </label>
                  <input
                    id="businessName"
                    type="text"
                    required
                    value={form.businessName}
                    onChange={(e) => updateField('businessName', e.target.value)}
                    placeholder="Brand or company name"
                    className="mt-1.5 w-full rounded-lg border border-[#C8D0DA]/20 bg-[#05070D] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#087BFF] focus:outline-none"
                  />
                  {fieldErrors.businessName && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.businessName}</p>
                  )}
                </div>

                {/* 3. Email Address */}
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-[#E2E8F0]">
                    3. Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-lg border border-[#C8D0DA]/20 bg-[#05070D] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#087BFF] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.email}</p>
                  )}
                </div>

                {/* 4. WhatsApp Number */}
                <div>
                  <label
                    htmlFor="whatsapp"
                    className="block text-xs font-semibold text-[#E2E8F0]"
                  >
                    4. WhatsApp Number *
                  </label>
                  <input
                    id="whatsapp"
                    type="tel"
                    required
                    value={form.whatsapp}
                    onChange={(e) => updateField('whatsapp', e.target.value)}
                    placeholder="+1 555 000 0000"
                    className="mt-1.5 w-full rounded-lg border border-[#C8D0DA]/20 bg-[#05070D] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#087BFF] focus:outline-none"
                  />
                  {fieldErrors.whatsapp && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.whatsapp}</p>
                  )}
                </div>

                {/* 5. Country */}
                <div>
                  <label
                    htmlFor="country"
                    className="block text-xs font-semibold text-[#E2E8F0]"
                  >
                    5. Country *
                  </label>
                  <input
                    id="country"
                    type="text"
                    required
                    value={form.country}
                    onChange={(e) => updateField('country', e.target.value)}
                    placeholder="Country / Region"
                    className="mt-1.5 w-full rounded-lg border border-[#C8D0DA]/20 bg-[#05070D] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#087BFF] focus:outline-none"
                  />
                  {fieldErrors.country && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.country}</p>
                  )}
                </div>

                {/* 6. Required Advertising Service */}
                <div>
                  <label
                    htmlFor="serviceCategory"
                    className="block text-xs font-semibold text-[#E2E8F0]"
                  >
                    6. Required Advertising Service *
                  </label>
                  <select
                    id="serviceCategory"
                    required
                    value={form.serviceCategory}
                    onChange={(e) => updateField('serviceCategory', e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#C8D0DA]/20 bg-[#05070D] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#087BFF] focus:outline-none"
                  >
                    <option value="">Select an advertising service</option>
                    {enabledCategories.map((cat) => (
                      <optgroup key={cat.id} label={`${cat.code}. ${cat.title}`}>
                        <option value={cat.title}>{cat.title} (General Category)</option>
                        {cat.items
                          .filter((item) => item.enabled)
                          .map((item) => (
                            <option key={item.id} value={`${cat.title} — ${item.title}`}>
                              {item.title}
                            </option>
                          ))}
                      </optgroup>
                    ))}
                  </select>
                  {fieldErrors.serviceCategory && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.serviceCategory}</p>
                  )}
                </div>

                {/* 7. Project Type */}
                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-xs font-semibold text-[#E2E8F0]"
                  >
                    7. Project Type *
                  </label>
                  <select
                    id="projectType"
                    required
                    value={form.projectType}
                    onChange={(e) => updateField('projectType', e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#C8D0DA]/20 bg-[#05070D] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#087BFF] focus:outline-none"
                  >
                    <option value="">Select project type</option>
                    {INQUIRY_PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.projectType && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.projectType}</p>
                  )}
                </div>

                {/* 9. Preferred Video Format */}
                <div>
                  <label
                    htmlFor="videoFormat"
                    className="block text-xs font-semibold text-[#E2E8F0]"
                  >
                    9. Preferred Video Format *
                  </label>
                  <select
                    id="videoFormat"
                    required
                    value={form.videoFormat}
                    onChange={(e) => updateField('videoFormat', e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#C8D0DA]/20 bg-[#05070D] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#087BFF] focus:outline-none"
                  >
                    <option value="">Select preferred format</option>
                    {INQUIRY_VIDEO_FORMATS.map((fmt) => (
                      <option key={fmt} value={fmt}>
                        {fmt}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.videoFormat && (
                    <p className="mt-1 text-xs text-rose-400">{fieldErrors.videoFormat}</p>
                  )}
                </div>
              </div>

              {/* 8. Project Description */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-xs font-semibold text-[#E2E8F0]"
                >
                  8. Project Description *
                </label>
                <textarea
                  id="description"
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Tell us about your product, target audience, visual style, and campaign goals..."
                  className="mt-1.5 w-full rounded-lg border border-[#C8D0DA]/20 bg-[#05070D] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#087BFF] focus:outline-none"
                />
                {fieldErrors.description && (
                  <p className="mt-1 text-xs text-rose-400">{fieldErrors.description}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* 10. Estimated Budget (optional) */}
                <div>
                  <label htmlFor="budget" className="block text-xs font-semibold text-[#E2E8F0]">
                    10. Estimated Budget (Optional)
                  </label>
                  <select
                    id="budget"
                    value={form.budget}
                    onChange={(e) => updateField('budget', e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#C8D0DA]/20 bg-[#05070D] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#087BFF] focus:outline-none"
                  >
                    <option value="">Select budget range (optional)</option>
                    {INQUIRY_BUDGET_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 11. Additional Requirements */}
                <div>
                  <label
                    htmlFor="additionalRequirements"
                    className="block text-xs font-semibold text-[#E2E8F0]"
                  >
                    11. Additional Requirements (Optional)
                  </label>
                  <input
                    id="additionalRequirements"
                    type="text"
                    value={form.additionalRequirements}
                    onChange={(e) => updateField('additionalRequirements', e.target.value)}
                    placeholder="Language, voiceover, deadline, or reference notes"
                    className="mt-1.5 w-full rounded-lg border border-[#C8D0DA]/20 bg-[#05070D] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#087BFF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#087BFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E8BFF] disabled:cursor-not-allowed disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>SENDING PROJECT INQUIRY...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>SEND PROJECT INQUIRY</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
