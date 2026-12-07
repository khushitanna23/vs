import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { FAQS, VEDANCO_BRAND, buildWhatsAppEnquiryUrl } from '../data/vedancoData';
import { Reveal } from './Reveal';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  background: string;
  notes: string;
  acknowledged: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  city?: string;
  acknowledged?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  background: 'Student',
  notes: '',
  acknowledged: false,
};

function generateApplicationId(): string {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `VSS-2026-${randomDigits}`;
}

export function FaqAndAdmissions() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedAppId, setSubmittedAppId] = useState<string | null>(null);
  const [savedToDb, setSavedToDb] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState(false);

  const toggleFaq = (id: string) => {
    setOpenFaqId((current) => (current === id ? '' : id));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 10 to 15 digit mobile or WhatsApp number.';
    }
    if (form.city.trim().length < 2) {
      nextErrors.city = 'Please enter your city.';
    }
    if (!form.acknowledged) {
      nextErrors.acknowledged = 'Please confirm you understand the official admission review process.';
    }
    return nextErrors;
  };

  const buildRegistrationWhatsAppMessage = (appId: string) =>
    [
      `*New Registration — ${VEDANCO_BRAND.name}*`,
      `Application ID: ${appId}`,
      `Course: ${VEDANCO_BRAND.course.title} (${VEDANCO_BRAND.course.fee} · ${VEDANCO_BRAND.course.duration} · ${VEDANCO_BRAND.course.mode})`,
      `Full Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Mobile / WhatsApp: ${form.phone.trim()}`,
      `City: ${form.city.trim()}`,
      `Background: ${form.background}`,
      form.notes.trim() ? `Learning Goal / Notes: ${form.notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);

    // Open blank tab synchronously inside user gesture so browser does not block WhatsApp redirect
    const waWindow = window.open('', '_blank');
    if (waWindow) {
      waWindow.opener = null;
    }

    let finalAppId = generateApplicationId();
    let persisted = false;

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          city: form.city.trim(),
          background: form.background,
          notes: form.notes.trim(),
          acknowledged: form.acknowledged,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        if (data?.applicationId) {
          finalAppId = data.applicationId;
        }
        persisted = Boolean(data?.savedToDatabase);
      }
    } catch {
      // Fallback gracefully if API is unreachable
    } finally {
      setSubmitting(false);
    }

    setSavedToDb(persisted);
    setSubmittedAppId(finalAppId);

    const waUrl = buildWhatsAppEnquiryUrl(buildRegistrationWhatsAppMessage(finalAppId));
    if (waWindow) {
      waWindow.location.href = waUrl;
    } else {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopyId = async () => {
    if (!submittedAppId) return;
    try {
      await navigator.clipboard.writeText(submittedAppId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const buildEmailHref = () => {
    const subject = encodeURIComponent(
      `Admission Enquiry — ${VEDANCO_BRAND.course.title} (${submittedAppId || 'New Enquiry'})`
    );
    const body = encodeURIComponent(
      [
        `Application ID: ${submittedAppId || 'Pending'}`,
        `Course: ${VEDANCO_BRAND.course.title} (${VEDANCO_BRAND.course.fee} · ${VEDANCO_BRAND.course.duration} · ${VEDANCO_BRAND.course.mode})`,
        `Full Name: ${form.fullName}`,
        `Email: ${form.email}`,
        `Mobile / WhatsApp: ${form.phone}`,
        `City: ${form.city}`,
        `Background: ${form.background}`,
        form.notes ? `Notes: ${form.notes}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${VEDANCO_BRAND.admissionsEmail}?subject=${subject}&body=${body}`;
  };

  const buildSubmittedWhatsAppUrl = () =>
    buildWhatsAppEnquiryUrl(buildRegistrationWhatsAppMessage(submittedAppId || 'Pending'));

  return (
    <>
      {/* Section 16 (Exact ABC Pure Black FAQ Style matching step_6_shot_12.png) */}
      <section id="faq" className="relative border-t border-white/10 bg-[#000000] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm text-cream-200/75 sm:text-base">
                Clear answers about AI Practical Training, curriculum modules, 1 Year Mentorship,
                and VEDANCO&apos;s official admission process.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 space-y-3.5">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition duration-200 ${
                    isOpen
                      ? 'border-[#01e022]/45 bg-[#121614]'
                      : 'border-white/10 bg-[#141414] hover:border-white/25'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-white sm:text-base">
                      {faq.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white">
                      {isOpen ? (
                        <Minus className="h-5 w-5 text-[#51ff25]" />
                      ) : (
                        <Plus className="h-5 w-5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={`${faq.id}-panel`}
                      className="border-t border-white/10 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-cream-200/85 sm:px-6"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 17: Admission Enquiry / Registration Form */}
      <section
        id="admissions"
        className="relative border-t border-white/10 abc-dual-bg py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Left Info & How Admissions Work */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <span className="inline-block rounded-full border border-[#01e022]/30 bg-[#0d1412] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#51ff25]">
                  Admissions Enquiry
                </span>
                <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                  Ready to Begin{' '}
                  <span className="abc-grad-text">AI Practical Training?</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-cream-200/85 sm:text-base">
                  Submit your admission enquiry for{' '}
                  <strong className="text-white">AI Practical Training</strong> (
                  {VEDANCO_BRAND.course.fee} · {VEDANCO_BRAND.course.duration} ·{' '}
                  {VEDANCO_BRAND.course.mode}) to receive your unique Application ID and official
                  enrollment guidance.
                </p>
              </Reveal>

              <div className="abc-dark-card rounded-2xl p-5 space-y-4">
                <h3 className="font-serif text-lg font-bold text-white">How Admissions Work</h3>
                <ol className="space-y-3 text-sm text-cream-200/85">
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#01e022]/20 text-xs font-bold text-[#51ff25]">
                      1
                    </span>
                    <span>
                      <strong className="text-white">Submit Enquiry:</strong> Fill out your details
                      and receive a unique Application ID.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#01e022]/20 text-xs font-bold text-[#51ff25]">
                      2
                    </span>
                    <span>
                      <strong className="text-white">Admissions Review:</strong> Our team reviews
                      your enquiry and reaches out with batch timings and official enrollment
                      instructions.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#01e022]/20 text-xs font-bold text-[#51ff25]">
                      3
                    </span>
                    <span>
                      <strong className="text-white">Official Confirmation:</strong> Admission and
                      fee payment ({VEDANCO_BRAND.course.fee}) are confirmed only after formal
                      verification.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/50 p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#51ff25]">
                  Verified Official Channels
                </p>
                <div className="flex flex-col gap-2.5 text-sm">
                  <a
                    href={`mailto:${VEDANCO_BRAND.admissionsEmail}`}
                    className="inline-flex items-center gap-2 text-cream-100 hover:text-[#51ff25] transition"
                  >
                    <Mail className="h-4 w-4 text-[#01e022]" />
                    {VEDANCO_BRAND.admissionsEmail}
                  </a>
                  <a
                    href={`mailto:${VEDANCO_BRAND.infoEmail}`}
                    className="inline-flex items-center gap-2 text-cream-200/80 hover:text-[#51ff25] transition"
                  >
                    <Mail className="h-4 w-4 text-cyan-300" />
                    {VEDANCO_BRAND.infoEmail}
                  </a>
                  <a
                    href={buildWhatsAppEnquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#51ff25] hover:text-white transition font-semibold"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp: {VEDANCO_BRAND.whatsappDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Admission Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="abc-dark-card rounded-3xl p-6 sm:p-8 border border-emerald-400/25">
                {submittedAppId ? (
                  <div className="space-y-5 text-center py-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#01e022]/20 text-[#51ff25]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-[#51ff25]">
                        Enquiry Registered
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-bold text-white">
                        Thank You, {form.fullName}
                      </h3>
                      <p className="mt-2 text-sm text-cream-200/80">
                        Your admission enquiry for {VEDANCO_BRAND.course.title} has been prepared
                        with a unique Application ID
                        {savedToDb ? ' and saved to our admissions database.' : '.'}
                      </p>
                    </div>

                    <div className="mx-auto flex max-w-sm items-center justify-between rounded-2xl border border-[#01e022]/40 bg-black/60 px-5 py-3.5">
                      <div className="text-left">
                        <p className="text-[11px] uppercase tracking-wider text-cream-200/65">
                          Application ID
                        </p>
                        <p className="font-mono text-lg font-bold text-[#51ff25]">
                          {submittedAppId}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyId}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copiedId ? 'Copied' : 'Copy'}
                      </button>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-black/50 p-4 text-left text-xs text-cream-200/85 space-y-1.5">
                      <p>
                        <strong className="text-white">Course:</strong> {VEDANCO_BRAND.course.title}{' '}
                        ({VEDANCO_BRAND.course.fee} · {VEDANCO_BRAND.course.duration} ·{' '}
                        {VEDANCO_BRAND.course.mode})
                      </p>
                      <p>
                        <strong className="text-white">Email:</strong> {form.email}
                      </p>
                      <p>
                        <strong className="text-white">Mobile / WhatsApp:</strong> {form.phone}
                      </p>
                      <p>
                        <strong className="text-white">City:</strong> {form.city} ({form.background})
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-center pt-2">
                      <a
                        href={buildSubmittedWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="abc-cta-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send Details on WhatsApp ({VEDANCO_BRAND.whatsappDisplay})
                      </a>
                      <a
                        href={buildEmailHref()}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#01e022]/40 bg-forest-950 px-6 py-3 text-sm font-semibold text-[#51ff25] hover:bg-forest-900"
                      >
                        <Mail className="h-4 w-4" />
                        Email {VEDANCO_BRAND.admissionsEmail}
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedAppId(null);
                        setForm(INITIAL_FORM);
                      }}
                      className="text-xs font-medium text-cream-200/70 underline underline-offset-4 hover:text-white cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-white">
                        Register Now — AI Practical Training
                      </h3>
                      <p className="mt-1 text-xs text-cream-200/75">
                        Complete the official admission enquiry form below to generate your
                        Application ID.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold text-cream-100"
                        >
                          Full Name <span className="text-[#51ff25]">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="Enter your full name"
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-sm text-white placeholder:text-cream-200/40 focus:border-[#01e022] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold text-cream-100"
                        >
                          Email Address <span className="text-[#51ff25]">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-sm text-white placeholder:text-cream-200/40 focus:border-[#01e022] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold text-cream-100"
                        >
                          Mobile / WhatsApp Number <span className="text-[#51ff25]">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 XXXXX XXXXX"
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-sm text-white placeholder:text-cream-200/40 focus:border-[#01e022] focus:outline-none"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="city"
                          className="block text-xs font-semibold text-cream-100"
                        >
                          City <span className="text-[#51ff25]">*</span>
                        </label>
                        <input
                          id="city"
                          type="text"
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          placeholder="e.g., Gandhinagar, Ahmedabad, Mumbai"
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-sm text-white placeholder:text-cream-200/40 focus:border-[#01e022] focus:outline-none"
                        />
                        {errors.city && <p className="mt-1 text-xs text-rose-400">{errors.city}</p>}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="background"
                          className="block text-xs font-semibold text-cream-100"
                        >
                          Current Background
                        </label>
                        <select
                          id="background"
                          value={form.background}
                          onChange={(e) => setForm({ ...form, background: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0a0f0d] px-4 py-3 text-sm text-white focus:border-[#01e022] focus:outline-none"
                        >
                          <option value="Student">Student</option>
                          <option value="Working Professional">Working Professional</option>
                          <option value="Freelancer">Freelancer</option>
                          <option value="Aspiring Founder / Entrepreneur">
                            Aspiring Founder / Entrepreneur
                          </option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <span className="block text-xs font-semibold text-cream-100">
                          Selected Course (Only Active Course)
                        </span>
                        <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#01e022]/35 bg-[#0b1f15] px-4 py-3 text-sm font-bold text-[#51ff25]">
                          <span>{VEDANCO_BRAND.course.title}</span>
                          <span>{VEDANCO_BRAND.course.fee}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="notes" className="block text-xs font-semibold text-cream-100">
                        Learning Goal / Question (Optional)
                      </label>
                      <textarea
                        id="notes"
                        rows={2}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Share what you are most excited to build (AI Web/SaaS, Call Agents, Agency, etc.)"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white placeholder:text-cream-200/40 focus:border-[#01e022] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="flex items-start gap-2.5 text-xs text-cream-200/80 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.acknowledged}
                          onChange={(e) => setForm({ ...form, acknowledged: e.target.checked })}
                          className="mt-0.5 h-4 w-4 rounded border-white/25 accent-[#01e022]"
                        />
                        <span>
                          I understand that submitting this enquiry registers my interest in{' '}
                          <strong className="text-white">AI Practical Training (₹5,999)</strong> and
                          does not confirm admission, complete fee payment, or guarantee placement or
                          earnings.
                        </span>
                      </label>
                      {errors.acknowledged && (
                        <p className="mt-1 text-xs text-rose-400">{errors.acknowledged}</p>
                      )}
                    </div>

                    <div className="abc-cta-shell rounded-2xl p-1.5">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="abc-cta-btn flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-extrabold uppercase tracking-wide text-white sm:text-base cursor-pointer disabled:opacity-70"
                      >
                        <Send className="h-4 w-4" />
                        {submitting ? 'Registering...' : 'Register Now'}
                      </button>
                    </div>

                    <p className="flex items-start gap-2 text-[11px] leading-relaxed text-cream-200/65">
                      <ShieldAlert className="h-4 w-4 shrink-0 text-[#01e022] mt-0.5" />
                      <span>{VEDANCO_BRAND.course.disclaimer}</span>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
