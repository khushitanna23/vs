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
import {
  FAQS,
  VEDANCO_BRAND,
  buildRegistrationWhatsAppMessage,
  buildWhatsAppEnquiryUrl,
  type RegistrationDetails,
} from '../data/vedancoData';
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

interface FaqAndAdmissionsProps {
  onRegistrationSuccess: (details: RegistrationDetails) => void;
  onRegistrationUpdated?: (updates: Partial<RegistrationDetails>) => void;
}

export function FaqAndAdmissions({
  onRegistrationSuccess,
  onRegistrationUpdated,
}: FaqAndAdmissionsProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedAppId, setSubmittedAppId] = useState<string | null>(null);
  const [savedToDb, setSavedToDb] = useState<boolean>(false);
  const [emailSent, setEmailSent] = useState<boolean>(false);
  const [resendingEmail, setResendingEmail] = useState<boolean>(false);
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

  const getWhatsAppMessage = (appId: string) =>
    buildRegistrationWhatsAppMessage({
      applicationId: appId,
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      city: form.city,
      background: form.background,
      notes: form.notes,
    });

  const sendEmailViaFormSubmit = async (appId: string): Promise<boolean> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${VEDANCO_BRAND.admissionsEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          _subject: `New Registration — ${VEDANCO_BRAND.course.title} (${appId}) — ${form.fullName.trim()}`,
          _template: 'table',
          _captcha: 'false',
          _replyto: form.email.trim(),
          Application_ID: appId,
          Course: `${VEDANCO_BRAND.course.title} (${VEDANCO_BRAND.course.duration} · ${VEDANCO_BRAND.course.mode})`,
          Full_Name: form.fullName.trim(),
          Email: form.email.trim(),
          Mobile_WhatsApp: form.phone.trim(),
          City: form.city.trim(),
          Background: form.background,
          Learning_Goal_Notes: form.notes.trim() || 'N/A',
        }),
      });
      const result = await res.json().catch(() => null);
      return res.ok && result?.success !== 'false';
    } catch {
      return false;
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    const finalAppId = generateApplicationId();
    const trimmedDetails = {
      applicationId: finalAppId,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      background: form.background,
      notes: form.notes.trim(),
    };

    // Open WhatsApp IMMEDIATELY on user submit (no waiting for API/email, no price in message)
    const waUrl = buildWhatsAppEnquiryUrl(buildRegistrationWhatsAppMessage(trimmedDetails));
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    // Immediately show the Thank You page so the button never hangs on "REGISTERING..."
    setSubmitting(false);
    setSubmittedAppId(finalAppId);
    setSavedToDb(false);
    setEmailSent(false);
    onRegistrationSuccess({
      ...trimmedDetails,
      savedToDb: false,
      emailSent: false,
    });

    // Save to backend database & send email in the background with timeouts
    void (async () => {
      let persisted = false;
      let emailed = false;

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);
      try {
        const response = await fetch('/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            applicationId: finalAppId,
            fullName: trimmedDetails.fullName,
            email: trimmedDetails.email,
            phone: trimmedDetails.phone,
            city: trimmedDetails.city,
            background: trimmedDetails.background,
            notes: trimmedDetails.notes,
            acknowledged: form.acknowledged,
          }),
        });
        if (response.ok) {
          const data = await response.json();
          persisted = Boolean(data?.savedToDatabase);
          emailed = Boolean(data?.emailSent);
        }
      } catch {
        // Fallback gracefully if API is unreachable or times out
      } finally {
        clearTimeout(timeoutId);
      }

      if (!emailed) {
        emailed = await sendEmailViaFormSubmit(finalAppId);
      }

      setSavedToDb(persisted);
      setEmailSent(emailed);
      onRegistrationUpdated?.({ savedToDb: persisted, emailSent: emailed });
    })();
  };

  const handleResendEmail = async () => {
    if (!submittedAppId || resendingEmail) return;
    setResendingEmail(true);
    const ok = await sendEmailViaFormSubmit(submittedAppId);
    if (ok) {
      setEmailSent(true);
    }
    setResendingEmail(false);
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

  const buildSubmittedWhatsAppUrl = () =>
    buildWhatsAppEnquiryUrl(getWhatsAppMessage(submittedAppId || 'Pending'));

  return (
    <>
      {/* Section 16: Frequently Asked Questions */}
      <section id="faq" className="relative border-t border-[#FEFAEE]/12 bg-[#071209] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-[#FEFAEE] sm:text-4xl lg:text-5xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm text-[#FEFAEE]/75 sm:text-base">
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
                      ? 'border-[#9ed498]/50 bg-[#132913]'
                      : 'border-[#FEFAEE]/12 bg-[#0d1c0e] hover:border-[#FEFAEE]/30'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#FEFAEE] sm:text-base">
                      {faq.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#FEFAEE]">
                      {isOpen ? (
                        <Minus className="h-5 w-5 text-[#9ed498]" />
                      ) : (
                        <Plus className="h-5 w-5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={`${faq.id}-panel`}
                      className="border-t border-[#FEFAEE]/12 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-[#FEFAEE]/85 sm:px-6"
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
        className="relative border-t border-[#FEFAEE]/12 abc-dual-bg py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Left Info & How Admissions Work */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <span className="inline-block rounded-full border border-[#FEFAEE]/25 bg-[#264A24] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#FEFAEE]">
                  Admissions Enquiry
                </span>
                <h2 className="mt-4 text-3xl font-extrabold text-[#FEFAEE] sm:text-4xl">
                  Ready to Begin{' '}
                  <span className="abc-grad-text">AI Practical Training?</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#FEFAEE]/85 sm:text-base">
                  Submit your admission enquiry for{' '}
                  <strong className="text-[#FEFAEE]">AI Practical Training</strong> (
                  {VEDANCO_BRAND.course.fee} · {VEDANCO_BRAND.course.duration} ·{' '}
                  {VEDANCO_BRAND.course.mode}) to receive your unique Application ID and official
                  enrollment guidance.
                </p>
              </Reveal>

              <div className="abc-dark-card rounded-2xl p-5 space-y-4">
                <h3 className="font-serif text-lg font-bold text-[#FEFAEE]">How Admissions Work</h3>
                <ol className="space-y-3 text-sm text-[#FEFAEE]/85">
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#264A24] text-xs font-bold text-[#FEFAEE]">
                      1
                    </span>
                    <span>
                      <strong className="text-[#FEFAEE]">Submit Enquiry:</strong> Fill out your
                      details and receive a unique Application ID.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#264A24] text-xs font-bold text-[#FEFAEE]">
                      2
                    </span>
                    <span>
                      <strong className="text-[#FEFAEE]">Admissions Review:</strong> Our team reviews
                      your enquiry and reaches out with batch timings and official enrollment
                      instructions.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#264A24] text-xs font-bold text-[#FEFAEE]">
                      3
                    </span>
                    <span>
                      <strong className="text-[#FEFAEE]">Official Confirmation:</strong> Admission
                      and fee payment ({VEDANCO_BRAND.course.fee}) are confirmed only after formal
                      verification.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="rounded-2xl border border-[#FEFAEE]/15 bg-[#0a190c]/85 p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#9ed498]">
                  Verified Official Channels
                </p>
                <div className="flex flex-col gap-2.5 text-sm">
                  <a
                    href={`mailto:${VEDANCO_BRAND.admissionsEmail}`}
                    className="inline-flex items-center gap-2 text-[#FEFAEE] hover:text-[#9ed498] transition"
                  >
                    <Mail className="h-4 w-4 text-[#9ed498]" />
                    {VEDANCO_BRAND.admissionsEmail}
                  </a>
                  <a
                    href={`mailto:${VEDANCO_BRAND.infoEmail}`}
                    className="inline-flex items-center gap-2 text-[#FEFAEE]/80 hover:text-[#9ed498] transition"
                  >
                    <Mail className="h-4 w-4 text-[#c7e8c2]" />
                    {VEDANCO_BRAND.infoEmail}
                  </a>
                  <a
                    href={buildWhatsAppEnquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#c7e8c2] hover:text-[#FEFAEE] transition font-semibold"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp: {VEDANCO_BRAND.whatsappDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Registration Form */}
            <div className="lg:col-span-7">
              <div className="abc-dark-card rounded-3xl p-6 sm:p-8 border border-[#FEFAEE]/20">
                {submittedAppId ? (
                  <div className="space-y-5 text-center py-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#264A24] text-[#FEFAEE]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-[#9ed498]">
                        Enquiry Registered
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-bold text-[#FEFAEE]">
                        Thank You, {form.fullName}
                      </h3>
                      <p className="mt-2 text-sm text-[#FEFAEE]/80">
                        Your admission enquiry for {VEDANCO_BRAND.course.title} has been prepared
                        with a unique Application ID
                        {savedToDb ? ', saved to our admissions database' : ''}
                        {emailSent
                          ? `, and emailed to ${VEDANCO_BRAND.admissionsEmail}.`
                          : `. You can send it to WhatsApp or ${VEDANCO_BRAND.admissionsEmail} below.`}
                      </p>
                    </div>

                    <div className="mx-auto flex max-w-sm items-center justify-between rounded-2xl border border-[#FEFAEE]/25 bg-[#071209] px-5 py-3.5">
                      <div className="text-left">
                        <p className="text-[11px] uppercase tracking-wider text-[#FEFAEE]/65">
                          Application ID
                        </p>
                        <p className="font-mono text-lg font-bold text-[#c7e8c2]">
                          {submittedAppId}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyId}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#FEFAEE]/25 bg-[#264A24] px-3 py-1.5 text-xs font-semibold text-[#FEFAEE] hover:bg-[#356632] cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copiedId ? 'Copied' : 'Copy'}
                      </button>
                    </div>

                    <div className="rounded-2xl border border-[#FEFAEE]/15 bg-[#071209]/80 p-4 text-left text-xs text-[#FEFAEE]/85 space-y-1.5">
                      <p>
                        <strong className="text-[#FEFAEE]">Course:</strong>{' '}
                        {VEDANCO_BRAND.course.title} ({VEDANCO_BRAND.course.fee} ·{' '}
                        {VEDANCO_BRAND.course.duration} · {VEDANCO_BRAND.course.mode})
                      </p>
                      <p>
                        <strong className="text-[#FEFAEE]">Email:</strong> {form.email}
                      </p>
                      <p>
                        <strong className="text-[#FEFAEE]">Mobile / WhatsApp:</strong> {form.phone}
                      </p>
                      <p>
                        <strong className="text-[#FEFAEE]">City:</strong> {form.city} (
                        {form.background})
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-center pt-2">
                      <a
                        href={buildSubmittedWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="abc-cta-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-[#FEFAEE]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send Details on WhatsApp ({VEDANCO_BRAND.whatsappDisplay})
                      </a>
                      <button
                        type="button"
                        onClick={handleResendEmail}
                        disabled={resendingEmail}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FEFAEE]/30 bg-[#132913] px-6 py-3 text-sm font-semibold text-[#FEFAEE] hover:bg-[#264A24] cursor-pointer disabled:opacity-70"
                      >
                        <Mail className="h-4 w-4" />
                        {resendingEmail
                          ? 'Sending Email...'
                          : emailSent
                            ? `Sent to ${VEDANCO_BRAND.admissionsEmail} ✓`
                            : `Send to ${VEDANCO_BRAND.admissionsEmail}`}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedAppId(null);
                        setForm(INITIAL_FORM);
                      }}
                      className="text-xs font-medium text-[#FEFAEE]/75 underline underline-offset-4 hover:text-[#FEFAEE] cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-[#FEFAEE]">
                        Register for Free — AI Practical Training
                      </h3>
                      <p className="mt-1 text-xs text-[#FEFAEE]/75">
                        Complete the official admission enquiry form below to generate your
                        Application ID.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold text-[#FEFAEE]"
                        >
                          Full Name <span className="text-[#9ed498]">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="Enter your full name"
                          className="mt-1.5 w-full rounded-xl border border-[#FEFAEE]/20 bg-[#071209]/90 px-4 py-3 text-sm text-[#FEFAEE] placeholder:text-[#FEFAEE]/40 focus:border-[#9ed498] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold text-[#FEFAEE]"
                        >
                          Email Address <span className="text-[#9ed498]">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-[#FEFAEE]/20 bg-[#071209]/90 px-4 py-3 text-sm text-[#FEFAEE] placeholder:text-[#FEFAEE]/40 focus:border-[#9ed498] focus:outline-none"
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
                          className="block text-xs font-semibold text-[#FEFAEE]"
                        >
                          Mobile / WhatsApp Number <span className="text-[#9ed498]">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 XXXXX XXXXX"
                          className="mt-1.5 w-full rounded-xl border border-[#FEFAEE]/20 bg-[#071209]/90 px-4 py-3 text-sm text-[#FEFAEE] placeholder:text-[#FEFAEE]/40 focus:border-[#9ed498] focus:outline-none"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="city"
                          className="block text-xs font-semibold text-[#FEFAEE]"
                        >
                          City <span className="text-[#9ed498]">*</span>
                        </label>
                        <input
                          id="city"
                          type="text"
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          placeholder="e.g., Gandhinagar, Ahmedabad, Mumbai"
                          className="mt-1.5 w-full rounded-xl border border-[#FEFAEE]/20 bg-[#071209]/90 px-4 py-3 text-sm text-[#FEFAEE] placeholder:text-[#FEFAEE]/40 focus:border-[#9ed498] focus:outline-none"
                        />
                        {errors.city && <p className="mt-1 text-xs text-rose-400">{errors.city}</p>}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="background"
                          className="block text-xs font-semibold text-[#FEFAEE]"
                        >
                          Current Background
                        </label>
                        <select
                          id="background"
                          value={form.background}
                          onChange={(e) => setForm({ ...form, background: e.target.value })}
                          className="mt-1.5 w-full rounded-xl border border-[#FEFAEE]/20 bg-[#071209] px-4 py-3 text-sm text-[#FEFAEE] focus:border-[#9ed498] focus:outline-none"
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
                        <span className="block text-xs font-semibold text-[#FEFAEE]">
                          Selected Course (Only Active Course)
                        </span>
                        <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#9ed498]/35 bg-[#264A24]/60 px-4 py-3 text-sm font-bold text-[#FEFAEE]">
                          <span>{VEDANCO_BRAND.course.title}</span>
                          <span>{VEDANCO_BRAND.course.fee}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="notes" className="block text-xs font-semibold text-[#FEFAEE]">
                        Learning Goal / Question (Optional)
                      </label>
                      <textarea
                        id="notes"
                        rows={2}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Share what you are most excited to build (AI Web/SaaS, Call Agents, Agency, etc.)"
                        className="mt-1.5 w-full rounded-xl border border-[#FEFAEE]/20 bg-[#071209]/90 px-4 py-2.5 text-sm text-[#FEFAEE] placeholder:text-[#FEFAEE]/40 focus:border-[#9ed498] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="flex items-start gap-2.5 text-xs text-[#FEFAEE]/80 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.acknowledged}
                          onChange={(e) => setForm({ ...form, acknowledged: e.target.checked })}
                          className="mt-0.5 h-4 w-4 rounded border-[#FEFAEE]/30 accent-[#264A24]"
                        />
                        <span>
                          I understand that submitting this enquiry registers my interest in{' '}
                          <strong className="text-[#FEFAEE]">
                            AI Practical Training (₹5,999)
                          </strong>{' '}
                          and does not confirm admission, complete fee payment, or guarantee
                          placement or earnings.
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
                        className="abc-cta-btn flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-extrabold uppercase tracking-wide text-[#FEFAEE] sm:text-base cursor-pointer disabled:opacity-70"
                      >
                        <Send className="h-4 w-4" />
                        {submitting ? 'Registering...' : 'Register for Free'}
                      </button>
                    </div>

                    <p className="flex items-start gap-2 text-[11px] leading-relaxed text-[#FEFAEE]/70">
                      <ShieldAlert className="h-4 w-4 shrink-0 text-[#9ed498] mt-0.5" />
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
