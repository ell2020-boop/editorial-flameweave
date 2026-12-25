import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Loader2 } from 'lucide-react';
import {
  BRAND,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  buildWhatsAppInquiryUrl,
  formatInquiryBrief,
  hasValidationErrors,
  validateInquiry,
  type InquiryFormValues,
  type InquiryValidationErrors,
  type ProjectServiceType,
} from '../utils/portfolio';
import { LuxuryText } from './LuxuryText';

interface ContactFormProps {
  preselectedService: ProjectServiceType | null;
  referenceNote: string;
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'fallback';

export function ContactForm({ preselectedService, referenceNote }: ContactFormProps) {
  const [values, setValues] = useState<InquiryFormValues>({
    name: '',
    phone: '',
    email: '',
    service: 'Architecture & Brand Showcase',
    timeline: TIMELINE_OPTIONS[0],
    message: '',
    honey: '',
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedService) return;
    setValues((prev) => ({
      ...prev,
      service: preselectedService,
      message:
        referenceNote && !prev.message.includes(referenceNote)
          ? `Interested in a direction similar to ${referenceNote}. `
          : prev.message,
    }));
  }, [preselectedService, referenceNote]);

  const updateField = <K extends keyof InquiryFormValues>(
    field: K,
    value: InquiryFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'name' || field === 'phone' || field === 'email') {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Honeypot bot guard
    if (values.honey.trim().length > 0) {
      return;
    }

    const nextErrors = validateInquiry(values);
    if (hasValidationErrors(nextErrors)) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitState('submitting');

    try {
      const response = await fetch(BRAND.formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Flameweave Inquiry: ${values.name.trim()}`,
          _template: 'table',
          name: values.name.trim(),
          phone: values.phone.trim(),
          email: values.email.trim() || 'Not provided',
          service: values.service,
          timeline: values.timeline,
          message: values.message.trim() || 'Requesting a free live preview.',
        }),
      });

      if (response.ok) {
        setSubmitState('sent');
      } else {
        setSubmitState('fallback');
      }
    } catch {
      // Network or sandbox CORS restriction: preserve the inquiry cleanly so the user can send via WhatsApp or copy
      setSubmitState('fallback');
    }
  };

  const handleCopyBrief = async () => {
    const brief = formatInquiryBrief(values);
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitState('idle');
    setValues({
      name: '',
      phone: '',
      email: '',
      service: preselectedService ?? 'Architecture & Brand Showcase',
      timeline: TIMELINE_OPTIONS[0],
      message: '',
      honey: '',
    });
    setErrors({});
  };

  if (submitState === 'sent' || submitState === 'fallback') {
    const whatsappUrl = buildWhatsAppInquiryUrl(values);
    return (
      <div
        role="status"
        className="border border-[#1F1F23] bg-[#060607] p-8 md:p-10"
        data-testid="inquiry-confirmation"
      >
        <p className="text-[12px] font-medium tracking-[0.06em] text-[#E8A861]">
          {submitState === 'sent' ? 'Inquiry received' : 'Ready to send directly'}
        </p>
        <h3 className="mt-3 font-serif text-[32px] leading-[1.1] text-[#F2EFE9]">
          {submitState === 'sent'
            ? `Thank you, ${values.name.trim()}.`
            : `Almost there, ${values.name.trim()}.`}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[#A19E97]">
          {submitState === 'sent'
            ? 'Your preview request has been sent to Flameweave Digital. Fortune responds directly within an hour during working hours.'
            : 'Direct email delivery could not reach the mail server from this browser preview. Your project brief is ready below to send instantly on WhatsApp or copy.'}
        </p>

        <dl className="mt-6 space-y-2.5 border-y border-[#24242A] py-5 text-[14px]">
          <div className="flex justify-between gap-4">
            <dt className="text-[#A19E97]">Service</dt>
            <dd className="text-right font-medium text-[#F2EFE9]">{values.service}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#A19E97]">Timeline</dt>
            <dd className="text-right font-mono text-[13px] text-[#F2EFE9]">{values.timeline}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#A19E97]">Phone / WhatsApp</dt>
            <dd className="text-right font-mono text-[13px] text-[#F2EFE9]">
              {values.phone.trim()}
            </dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F2EFE9] px-6 py-3.5 text-[13px] font-semibold text-[#070708] transition-colors hover:bg-[#E8A861]"
          >
            <span>Send Brief on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#24242A] px-5 py-3.5 text-[13px] font-medium text-[#F2EFE9] transition-colors hover:border-[#E8A861] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#E8A861]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Brief</span>
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="mt-6 text-[13px] text-[#A19E97] underline underline-offset-4 transition-colors hover:text-[#F2EFE9] cursor-pointer"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#1F1F23] bg-[#060607] p-7 md:p-10"
    >
      <div className="border-b border-[#1F1F23] pb-6">
        <h3 className="font-serif text-[28px] leading-[1.15] text-[#F2EFE9] md:text-[32px]">
          <LuxuryText
            text="Request your free live preview"
            variant="display"
            baseDelay={180}
            staggerMs={62}
          />
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-[#A19E97]">
          <LuxuryText
            text="Share your business details below. No upfront payment required to discuss scope or view a preview direction."
            variant="body"
            baseDelay={360}
            maxTotalStaggerMs={480}
          />
        </p>
      </div>

      {/* Honeypot */}
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        value={values.honey}
        onChange={(e) => updateField('honey', e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-name"
            className="block text-[12px] font-medium text-[#C8C4BC]"
          >
            Full name <span className="text-[#E8A861]">*</span>
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name"
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
            className={`mt-2 w-full border-b bg-transparent px-0 py-3 text-[15px] text-[#F2EFE9] placeholder-[#6B6862] transition-colors focus:border-[#E8A861] focus:outline-none ${
              errors.name ? 'border-[#D97757]' : 'border-[#2E2E36]'
            }`}
          />
          {errors.name && (
            <p id="inquiry-name-error" role="alert" className="mt-1.5 text-[12px] text-[#E9A186]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-phone"
            className="block text-[12px] font-medium text-[#C8C4BC]"
          >
            Phone or WhatsApp <span className="text-[#E8A861]">*</span>
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="+1 (555) 234-5678"
            value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'inquiry-phone-error' : undefined}
            className={`mt-2 w-full border-b bg-transparent px-0 py-3 text-[15px] text-[#F2EFE9] placeholder-[#6B6862] transition-colors focus:border-[#E8A861] focus:outline-none ${
              errors.phone ? 'border-[#D97757]' : 'border-[#2E2E36]'
            }`}
          />
          {errors.phone && (
            <p id="inquiry-phone-error" role="alert" className="mt-1.5 text-[12px] text-[#E9A186]">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-email"
            className="block text-[12px] font-medium text-[#C8C4BC]"
          >
            Email <span className="text-[#6B6862]">(optional)</span>
          </label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
            className={`mt-2 w-full border-b bg-transparent px-0 py-3 text-[15px] text-[#F2EFE9] placeholder-[#6B6862] transition-colors focus:border-[#E8A861] focus:outline-none ${
              errors.email ? 'border-[#D97757]' : 'border-[#2E2E36]'
            }`}
          />
          {errors.email && (
            <p id="inquiry-email-error" role="alert" className="mt-1.5 text-[12px] text-[#E9A186]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-timeline"
            className="block text-[12px] font-medium text-[#C8C4BC]"
          >
            Target timeline
          </label>
          <select
            id="inquiry-timeline"
            name="timeline"
            value={values.timeline}
            onChange={(e) => updateField('timeline', e.target.value)}
            className="mt-2 w-full border-b border-[#2E2E36] bg-[#060607] px-0 py-3 text-[15px] text-[#F2EFE9] transition-colors focus:border-[#E8A861] focus:outline-none cursor-pointer"
          >
            {TIMELINE_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-[#060607] text-[#F2EFE9]">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="inquiry-service"
          className="block text-[12px] font-medium text-[#C8C4BC]"
        >
          Website focus
        </label>
        <select
          id="inquiry-service"
          name="service"
          value={values.service}
          onChange={(e) => updateField('service', e.target.value as ProjectServiceType)}
          className="mt-2 w-full border-b border-[#2E2E36] bg-[#060607] px-0 py-3 text-[15px] text-[#F2EFE9] transition-colors focus:border-[#E8A861] focus:outline-none cursor-pointer"
        >
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option} className="bg-[#060607] text-[#F2EFE9]">
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6">
        <label
          htmlFor="inquiry-message"
          className="block text-[12px] font-medium text-[#C8C4BC]"
        >
          Project details <span className="text-[#6B6862]">(optional)</span>
        </label>
        <textarea
          id="inquiry-message"
          name="message"
          rows={3}
          placeholder="Tell us about your business, existing website URL, or booking link..."
          value={values.message}
          onChange={(e) => updateField('message', e.target.value)}
          className="mt-2 w-full resize-none border-b border-[#2E2E36] bg-transparent px-0 py-3 text-[15px] leading-relaxed text-[#F2EFE9] placeholder-[#6B6862] transition-colors focus:border-[#E8A861] focus:outline-none"
        />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitState === 'submitting'}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2EFE9] px-7 py-3.5 text-[13px] font-semibold text-[#070708] transition-colors duration-200 hover:bg-[#E8A861] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
        >
          {submitState === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending request...</span>
            </>
          ) : (
            <>
              <span>Request My Free Preview</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <span className="text-[12px] text-[#A19E97]">Direct replies within an hour.</span>
      </div>
    </form>
  );
}
