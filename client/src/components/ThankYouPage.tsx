import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import {
  VEDANCO_BRAND,
  buildRegistrationWhatsAppMessage,
  buildWhatsAppEnquiryUrl,
  type RegistrationDetails,
} from '../data/vedancoData';
import { Navbar } from './Navbar';

interface ThankYouPageProps {
  registration: RegistrationDetails | null;
  onBackHome: () => void;
  onRegisterClick: () => void;
}

export function ThankYouPage({
  registration,
  onBackHome,
  onRegisterClick,
}: ThankYouPageProps) {
  const [copiedId, setCopiedId] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [resendingEmail, setResendingEmail] = useState(false);
  const isEmailSent = emailSent || Boolean(registration?.emailSent);

  const whatsappUrl = registration
    ? buildWhatsAppEnquiryUrl(buildRegistrationWhatsAppMessage(registration))
    : buildWhatsAppEnquiryUrl();

  const handleCopyId = async () => {
    if (!registration?.applicationId) return;
    try {
      await navigator.clipboard.writeText(registration.applicationId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleResendEmail = async () => {
    if (!registration || resendingEmail) return;
    setResendingEmail(true);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${VEDANCO_BRAND.admissionsEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Registration — ${VEDANCO_BRAND.course.title} (${registration.applicationId}) — ${registration.fullName}`,
          _template: 'table',
          _captcha: 'false',
          _replyto: registration.email,
          Application_ID: registration.applicationId,
          Course: `${VEDANCO_BRAND.course.title} (${VEDANCO_BRAND.course.duration} · ${VEDANCO_BRAND.course.mode})`,
          Full_Name: registration.fullName,
          Email: registration.email,
          Mobile_WhatsApp: registration.phone,
          City: registration.city,
          Background: registration.background,
          Learning_Goal_Notes: registration.notes || 'N/A',
        }),
      });
      const result = await res.json().catch(() => null);
      if (res.ok && result?.success !== 'false') {
        setEmailSent(true);
      }
    } catch {
      // Ignore network errors
    } finally {
      setResendingEmail(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#071209] text-[#FEFAEE] flex flex-col">
      <Navbar onLogoClick={onBackHome} onRegisterClick={onRegisterClick} />

      <main className="relative flex-1 flex items-center justify-center overflow-hidden abc-dual-bg px-4 py-14 sm:px-6 sm:py-20">
        {/* Soft background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 left-1/4 h-72 w-72 rounded-full bg-[#264A24]/50 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-[#72b66b]/20 blur-[130px]"
        />

        <div className="relative w-full max-w-2xl">
          <div className="abc-dark-card rounded-3xl border border-[#FEFAEE]/20 p-6 sm:p-10 text-center shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#9ed498]/60 bg-[#264A24] text-[#FEFAEE] shadow-[0_0_32px_rgba(158,212,152,0.45)]">
              <CheckCircle2 className="h-9 w-9 text-[#c7e8c2]" />
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#FEFAEE]/20 bg-[#132913] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#9ed498]">
              <Sparkles className="h-3.5 w-3.5" />
              Registration Completed
            </div>

            <h1 className="mt-4 font-serif text-3xl font-bold text-[#FEFAEE] sm:text-4xl">
              {registration?.fullName
                ? `Thank You, ${registration.fullName}!`
                : 'Thank You for Registering!'}
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#FEFAEE]/85 sm:text-base">
              Your free registration for{' '}
              <strong className="text-[#FEFAEE]">{VEDANCO_BRAND.course.title}</strong> has been
              received
              {registration?.savedToDb ? ', saved to our admissions database' : ''}
              {isEmailSent
                ? `, and emailed to ${VEDANCO_BRAND.admissionsEmail}.`
                : '. Our team will reach out to you shortly with the next steps.'}
            </p>

            {registration && (
              <>
                <div className="mx-auto mt-6 flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-[#FEFAEE]/25 bg-[#071209] px-5 py-3.5">
                  <div className="text-left">
                    <p className="text-[11px] uppercase tracking-wider text-[#FEFAEE]/65">
                      Application ID
                    </p>
                    <p className="font-mono text-lg font-bold text-[#c7e8c2]">
                      {registration.applicationId}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#FEFAEE]/25 bg-[#264A24] px-3 py-1.5 text-xs font-semibold text-[#FEFAEE] transition hover:bg-[#356632] cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copiedId ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="mt-6 rounded-2xl border border-[#FEFAEE]/15 bg-[#071209]/85 p-5 text-left text-sm text-[#FEFAEE]/85 space-y-2">
                  <p>
                    <strong className="text-[#FEFAEE]">Course:</strong>{' '}
                    {VEDANCO_BRAND.course.title} ({VEDANCO_BRAND.course.duration} ·{' '}
                    {VEDANCO_BRAND.course.mode})
                  </p>
                  <p>
                    <strong className="text-[#FEFAEE]">Full Name:</strong> {registration.fullName}
                  </p>
                  <p>
                    <strong className="text-[#FEFAEE]">Email:</strong> {registration.email}
                  </p>
                  <p>
                    <strong className="text-[#FEFAEE]">Mobile / WhatsApp:</strong>{' '}
                    {registration.phone}
                  </p>
                  <p>
                    <strong className="text-[#FEFAEE]">City:</strong> {registration.city}
                  </p>
                  <p>
                    <strong className="text-[#FEFAEE]">Background:</strong>{' '}
                    {registration.background}
                  </p>
                  {registration.notes && (
                    <p>
                      <strong className="text-[#FEFAEE]">Learning Goal / Notes:</strong>{' '}
                      {registration.notes}
                    </p>
                  )}
                </div>
              </>
            )}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="abc-cta-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-[#FEFAEE]"
              >
                <MessageCircle className="h-4 w-4" />
                Send Details on WhatsApp ({VEDANCO_BRAND.whatsappDisplay})
              </a>

              {registration && (
                <button
                  type="button"
                  onClick={handleResendEmail}
                  disabled={resendingEmail}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FEFAEE]/30 bg-[#132913] px-6 py-3.5 text-sm font-semibold text-[#FEFAEE] transition hover:bg-[#264A24] cursor-pointer disabled:opacity-70"
                >
                  <Mail className="h-4 w-4" />
                  {resendingEmail
                    ? 'Sending Email...'
                    : isEmailSent
                      ? 'Email Sent ✓'
                      : 'Send Email Copy'}
                </button>
              )}
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c7e8c2] underline underline-offset-4 transition hover:text-[#FEFAEE] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
