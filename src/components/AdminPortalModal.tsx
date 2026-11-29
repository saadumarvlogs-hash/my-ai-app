import {
  CheckCircle2,
  Inbox,
  KeyRound,
  LogOut,
  RefreshCw,
  Settings,
  Trash2,
  X,
} from 'lucide-react';
import {useCallback, useEffect, useState, type FormEvent} from 'react';
import {AGENCY_CONTACT_CONFIG, PORTFOLIO_PROJECTS, SOCIAL_CHANNELS} from '../config/agencyConfig';

type InquiryStatus = 'new' | 'reviewing' | 'responded' | 'archived';

interface InquiryRecord {
  id: string;
  createdAt: string;
  status: InquiryStatus;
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
  emailDelivery: {
    status: 'sent' | 'not_configured' | 'failed';
    detail: string;
  };
}

interface AdminPortalModalProps {
  open: boolean;
  onClose: () => void;
}

export function AdminPortalModal({open, onClose}: AdminPortalModalProps) {
  const [adminReady, setAdminReady] = useState<boolean | null>(null);
  const [envOverride, setEnvOverride] = useState(false);
  const [token, setToken] = useState<string | null>(null); // In-memory Bearer token only
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'inquiries' | 'setup'>('inquiries');
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [missingEnvVars, setMissingEnvVars] = useState<string[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  useEffect(() => {
    if (!open) return;
    fetch('/api/admin/status')
      .then((res) => res.json())
      .then((data) => {
        setAdminReady(Boolean(data.configured));
        setEnvOverride(Boolean(data.envOverride));
      })
      .catch(() => {
        setAdminReady(false);
      });
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const fetchInquiries = useCallback(async (authToken: string) => {
    setLoadingInquiries(true);
    try {
      const res = await fetch('/api/admin/inquiries', {
        headers: {Authorization: `Bearer ${authToken}`},
      });
      if (res.status === 401) {
        setToken(null);
        setAuthError('Session expired. Please sign in again.');
        return;
      }
      const data = await res.json();
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      setMissingEnvVars(data.system?.missingEmailEnvVars ?? []);
    } finally {
      setLoadingInquiries(false);
    }
  }, []);

  useEffect(() => {
    if (open && token) {
      fetchInquiries(token);
    }
  }, [open, token, fetchInquiries]);

  if (!open) return null;

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    const endpoint = adminReady ? '/api/admin/login' : '/api/admin/bootstrap';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({passcode}),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setAdminReady(true);
      setToken(data.token);
      setPasscode('');
    } catch {
      setAuthError('Unable to reach server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleStatusChange = async (id: string, status: InquiryStatus) => {
    if (!token) return;
    const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({status}),
    });
    if (res.ok) {
      setInquiries((prev) => prev.map((item) => (item.id === id ? {...item, status} : item)));
    }
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: {Authorization: `Bearer ${token}`},
    });
    if (res.ok) {
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const filteredInquiries =
    statusFilter === 'all'
      ? inquiries
      : inquiries.filter((item) => item.status === statusFilter);

  const facebookConfigured = SOCIAL_CHANNELS.find((s) => s.id === 'facebook')?.configured;
  const videosAttachedCount = PORTFOLIO_PROJECTS.filter((p) => Boolean(p.videoUrl)).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-portal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070D]/90 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#C8D0DA]/20 bg-[#0B0F1A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#C8D0DA]/12 px-6 py-4">
          <div className="flex items-center gap-3">
            <KeyRound className="h-5 w-5 text-[#087BFF]" />
            <div>
              <h2 id="admin-portal-title" className="font-display text-lg font-bold text-[#F8FAFC]">
                SAAD ADWORKS — Agency Inquiry Portal
              </h2>
              <p className="text-xs text-[#9BA6B5]">
                Protected owner workspace for reviewing client project briefs
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {token && (
              <button
                type="button"
                onClick={() => setToken(null)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8D0DA]/15 px-3 py-1.5 text-xs font-medium text-[#C8D0DA] hover:text-white cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Agency Inquiry Portal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8D0DA]/15 text-[#C8D0DA] hover:border-[#087BFF] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!token ? (
            <div className="mx-auto max-w-md py-6">
              <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                {adminReady === false
                  ? 'Set Initial Admin Portal Passcode'
                  : 'Sign In to Inquiry Portal'}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9BA6B5]">
                {adminReady === false
                  ? 'No ADMIN_PASSCODE environment variable is configured yet. Create an initial passcode (minimum 8 characters) to lock and access your inquiry dashboard.'
                  : envOverride
                    ? 'Enter your configured ADMIN_PASSCODE environment secret.'
                    : 'Enter your agency admin passcode to view client project inquiries.'}
              </p>

              {authError && (
                <p className="mt-4 rounded-lg border border-rose-500/35 bg-rose-950/40 px-3.5 py-2.5 text-xs text-rose-200">
                  {authError}
                </p>
              )}

              <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="adminPasscodeInput"
                    className="block text-xs font-semibold text-[#E2E8F0]"
                  >
                    {adminReady === false ? 'Create Admin Passcode' : 'Admin Passcode'}
                  </label>
                  <input
                    id="adminPasscodeInput"
                    type="password"
                    required
                    minLength={adminReady === false ? 8 : 1}
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder={adminReady === false ? 'Minimum 8 characters' : 'Enter passcode'}
                    className="mt-1.5 w-full rounded-lg border border-[#C8D0DA]/20 bg-[#05070D] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#087BFF] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#087BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E8BFF] disabled:opacity-60 cursor-pointer"
                >
                  {authLoading
                    ? 'Verifying...'
                    : adminReady === false
                      ? 'Save Passcode & Open Portal'
                      : 'Unlock Inquiry Portal'}
                </button>
              </form>
            </div>
          ) : (
            <div>
              {/* Portal Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C8D0DA]/12 pb-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('inquiries')}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                      activeTab === 'inquiries'
                        ? 'bg-[#087BFF] text-white'
                        : 'bg-[#070B14] text-[#C8D0DA] hover:text-white'
                    }`}
                  >
                    <Inbox className="h-3.5 w-3.5" />
                    <span>Received Inquiries ({inquiries.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('setup')}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                      activeTab === 'setup'
                        ? 'bg-[#087BFF] text-white'
                        : 'bg-[#070B14] text-[#C8D0DA] hover:text-white'
                    }`}
                  >
                    <Settings className="h-3.5 w-3.5" />
                    <span>Integration &amp; Config Status</span>
                  </button>
                </div>

                {activeTab === 'inquiries' && (
                  <button
                    type="button"
                    onClick={() => fetchInquiries(token)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8D0DA]/15 bg-[#070B14] px-3 py-1.5 text-xs font-medium text-[#C8D0DA] hover:text-white cursor-pointer"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${loadingInquiries ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>
                )}
              </div>

              {activeTab === 'inquiries' ? (
                <div className="mt-5">
                  <div className="flex flex-wrap gap-2">
                    {(['all', 'new', 'reviewing', 'responded', 'archived'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`rounded-md border px-3 py-1.5 text-xs font-medium capitalize cursor-pointer ${
                          statusFilter === st
                            ? 'border-[#087BFF] bg-[#087BFF]/15 text-white'
                            : 'border-[#C8D0DA]/12 bg-[#070B14] text-[#9BA6B5] hover:text-white'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  {filteredInquiries.length === 0 ? (
                    <div className="mt-8 rounded-xl border border-[#C8D0DA]/12 bg-[#070B14] p-10 text-center">
                      <p className="font-display text-base font-semibold text-[#F8FAFC]">
                        No inquiries in this view
                      </p>
                      <p className="mt-1 text-xs text-[#9BA6B5]">
                        Submissions sent through the Client Project Inquiry Form appear here
                        immediately.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-5 space-y-4">
                      {filteredInquiries.map((inq) => (
                        <div
                          key={inq.id}
                          className="rounded-xl border border-[#C8D0DA]/15 bg-[#070B14] p-5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <p className="text-xs text-[#9BA6B5]">
                                <span className="font-mono text-[#087BFF]">{inq.id}</span>
                                <span className="mx-2">·</span>
                                <span className="font-mono tabular-nums">
                                  {new Date(inq.createdAt).toLocaleString()}
                                </span>
                                <span className="mx-2">·</span>
                                <span>
                                  Email:{' '}
                                  {inq.emailDelivery.status === 'sent'
                                    ? 'Delivered'
                                    : inq.emailDelivery.status === 'failed'
                                      ? 'Failed'
                                      : 'SMTP not configured'}
                                </span>
                              </p>
                              <h4 className="mt-1 font-display text-lg font-bold text-[#F8FAFC]">
                                {inq.businessName} — {inq.fullName}
                              </h4>
                              <p className="mt-1 text-xs text-[#C8D0DA]">
                                {inq.email} · WhatsApp: {inq.whatsapp} · {inq.country}
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <select
                                aria-label={`Status for ${inq.businessName}`}
                                value={inq.status}
                                onChange={(e) =>
                                  handleStatusChange(inq.id, e.target.value as InquiryStatus)
                                }
                                className="rounded-lg border border-[#C8D0DA]/20 bg-[#05070D] px-2.5 py-1.5 text-xs font-medium text-[#F8FAFC]"
                              >
                                <option value="new">New</option>
                                <option value="reviewing">Reviewing</option>
                                <option value="responded">Responded</option>
                                <option value="archived">Archived</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => handleDelete(inq.id)}
                                aria-label={`Delete inquiry ${inq.id}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#C8D0DA]/15 text-[#9BA6B5] hover:border-rose-500/50 hover:text-rose-400 cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#C8D0DA]/10 pt-4 text-xs sm:grid-cols-3">
                            <div>
                              <span className="text-[#9BA6B5]">Service: </span>
                              <span className="text-[#F8FAFC]">{inq.serviceCategory}</span>
                            </div>
                            <div>
                              <span className="text-[#9BA6B5]">Project Type: </span>
                              <span className="text-[#F8FAFC]">{inq.projectType}</span>
                            </div>
                            <div>
                              <span className="text-[#9BA6B5]">Format / Budget: </span>
                              <span className="text-[#F8FAFC]">
                                {inq.videoFormat} ({inq.budget || 'Not specified'})
                              </span>
                            </div>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-[#C8D0DA]">
                            {inq.description}
                          </p>
                          {inq.additionalRequirements && (
                            <p className="mt-2 text-xs text-[#9BA6B5]">
                              Additional notes: {inq.additionalRequirements}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-5 space-y-4 text-sm">
                  <div className="rounded-xl border border-[#C8D0DA]/15 bg-[#070B14] p-5">
                    <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                      Owner Configuration Checklist
                    </h4>
                    <ul className="mt-4 space-y-3 text-xs text-[#C8D0DA]">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            missingEnvVars.length === 0 ? 'text-emerald-400' : 'text-amber-400'
                          }`}
                        />
                        <span>
                          <strong>SMTP Email Forwarding:</strong>{' '}
                          {missingEnvVars.length === 0
                            ? 'Configured and active.'
                            : `Missing environment variables: ${missingEnvVars.join(', ')}.`}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            AGENCY_CONTACT_CONFIG.businessEmail
                              ? 'text-emerald-400'
                              : 'text-amber-400'
                          }`}
                        />
                        <span>
                          <strong>Public Business Email:</strong>{' '}
                          {AGENCY_CONTACT_CONFIG.businessEmail ||
                            'Not set yet — add businessEmail in src/config/agencyConfig.ts.'}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            AGENCY_CONTACT_CONFIG.whatsappNumber
                              ? 'text-emerald-400'
                              : 'text-amber-400'
                          }`}
                        />
                        <span>
                          <strong>WhatsApp Click-to-Chat:</strong>{' '}
                          {AGENCY_CONTACT_CONFIG.whatsappNumber ||
                            'Not set yet — add whatsappNumber in src/config/agencyConfig.ts.'}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            facebookConfigured ? 'text-emerald-400' : 'text-amber-400'
                          }`}
                        />
                        <span>
                          <strong>Facebook Page URL:</strong>{' '}
                          {facebookConfigured
                            ? 'Configured.'
                            : 'Pending exact URL in src/config/agencyConfig.ts (Instagram & TikTok @saadadcentre are live).'}
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            videosAttachedCount > 0 ? 'text-emerald-400' : 'text-amber-400'
                          }`}
                        />
                        <span>
                          <strong>Portfolio MP4 / Hosted Videos:</strong> {videosAttachedCount} of{' '}
                          {PORTFOLIO_PROJECTS.length} slots have video URLs attached in
                          src/config/agencyConfig.ts.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
