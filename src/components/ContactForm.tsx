import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Loader2, X } from 'lucide-react';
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
import { MagneticButton } from './MagneticButton';
import { useLanguage } from '../i18n/LanguageContext';

interface ContactFormProps {
  preselectedService: ProjectServiceType | null;
  referenceNote: string;
  selectedTier: string;
  onClearTier: () => void;
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'fallback';

export function ContactForm({
  preselectedService,
  referenceNote,
  selectedTier,
  onClearTier,
}: ContactFormProps) {
  const { locale, t } = useLanguage();
  const [values, setValues] = useState<InquiryFormValues>({
    name: '',
    phone: '',
    email: '',
    service: 'Architecture & Brand Showcase',
    timeline: TIMELINE_OPTIONS[0],
    selectedTier: '',
    message: '',
    honey: '',
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      service: preselectedService ?? prev.service,
      selectedTier,
      message:
        referenceNote && !prev.message.includes(referenceNote)
          ? prev.message
            ? `${prev.message} (Reference: ${referenceNote})`
            : `Interested in a direction similar to ${referenceNote}. `
          : prev.message,
    }));
  }, [preselectedService, referenceNote, selectedTier]);

  const updateField = <K extends keyof InquiryFormValues>(
    field: K,
    value: InquiryFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'name' || field === 'phone' || field === 'email') {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const localizeErrors = (raw: InquiryValidationErrors): InquiryValidationErrors => {
    const out: InquiryValidationErrors = {};
    if (raw.name) {
      out.name = values.name.trim().length === 0 ? t.contact.errors.nameRequired : t.contact.errors.nameShort;
    }
    if (raw.phone) {
      out.phone =
        values.phone.trim().length === 0 ? t.contact.errors.phoneRequired : t.contact.errors.phoneInvalid;
    }
    if (raw.email) {
      out.email = t.contact.errors.emailInvalid;
    }
    return out;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Honeypot bot guard
    if (values.honey.trim().length > 0) {
      return;
    }

    const rawErrors = validateInquiry(values);
    if (hasValidationErrors(rawErrors)) {
      setErrors(localizeErrors(rawErrors));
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
          package_tier: values.selectedTier?.trim() || 'Not specified',
          message: values.message.trim() || 'Requesting a free live preview.',
        }),
      });

      if (response.ok) {
        setSubmitState('sent');
      } else {
        setSubmitState('fallback');
      }
    } catch {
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
      selectedTier: '',
      message: '',
      honey: '',
    });
    onClearTier();
    setErrors({});
  };

  const timelineIndex = TIMELINE_OPTIONS.indexOf(values.timeline as (typeof TIMELINE_OPTIONS)[number]);
  const displayTimeline =
    timelineIndex >= 0 ? (t.contact.timelines[timelineIndex] ?? values.timeline) : values.timeline;

  if (submitState === 'sent' || submitState === 'fallback') {
    const whatsappUrl = buildWhatsAppInquiryUrl(values);
    return (
      <div
        role="status"
        className="border border-[#3E3E4C] bg-[#070709] p-8 md:p-10"
        data-testid="inquiry-confirmation"
      >
        <p className="text-[13px] font-semibold tracking-[0.04em] text-[#FFDC85]">
          {submitState === 'sent' ? t.contact.sentEyebrow : t.contact.fallbackEyebrow}
        </p>
        <h3 className="mt-3 font-serif text-[34px] font-normal leading-[1.1] text-[#FFFFFF]">
          {(submitState === 'sent' ? t.contact.sentTitle : t.contact.fallbackTitle).replace(
            '{name}',
            values.name.trim(),
          )}
        </h3>
        <p className="mt-3 text-[16px] leading-relaxed text-[#F5F2EC]">
          {submitState === 'sent' ? t.contact.sentBody : t.contact.fallbackBody}
        </p>

        <dl className="mt-6 space-y-2.5 border-y border-[#3E3E4C] py-5 text-[15px]">
          {values.selectedTier?.trim() && (
            <div className="flex justify-between gap-4">
              <dt className="text-[#F5F2EC]">{t.contact.selectedTierLabel}</dt>
              <dd className="text-end font-medium text-[#FFDC85]">{values.selectedTier}</dd>
            </div>
          )}
          <div className="flex justify-between gap-4">
            <dt className="text-[#F5F2EC]">{t.contact.serviceLabel}</dt>
            <dd className="text-end font-medium text-[#FFFFFF]">{values.service}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#F5F2EC]">{t.contact.timelineLabel}</dt>
            <dd className="text-end font-mono text-[14px] text-[#FFFFFF]">{displayTimeline}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#F5F2EC]">{t.contact.phoneLabel}</dt>
            <dd className="text-end font-mono text-[14px] text-[#FFFFFF]" dir="ltr">
              {values.phone.trim()}
            </dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <MagneticButton className="flex-1" strength={0.18}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFFFFF] px-6 py-3.5 text-[14px] font-semibold text-[#000000] transition-colors hover:bg-[#FFC973]"
            >
              <span>{t.contact.sendWhatsApp}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </MagneticButton>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#3E3E4C] px-5 py-3.5 text-[14px] font-medium text-[#FFFFFF] transition-colors hover:border-[#FFC973] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#FFDC85]" aria-hidden="true" />
                <span>{t.contact.copied}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.copyBrief}</span>
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="mt-6 text-[14px] text-[#F5F2EC] underline underline-offset-4 transition-colors hover:text-[#FFFFFF] cursor-pointer"
        >
          {t.contact.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#3E3E4C] bg-[#08080A] p-7 md:p-10"
    >
      <div key={locale} className="border-b border-[#3E3E4C] pb-6">
        <h3 className="font-serif text-[30px] font-medium leading-[1.14] text-[#FFFFFF] md:text-[34px]">
          <LuxuryText
            text={t.contact.formTitle}
            variant="display"
            baseDelay={180}
            staggerMs={62}
          />
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-[#F5F2EC]">
          <LuxuryText
            text={t.contact.formSubtitle}
            variant="body"
            baseDelay={360}
            maxTotalStaggerMs={480}
          />
        </p>
        {values.selectedTier?.trim() && (
          <div className="mt-4 flex items-center justify-between gap-3 border border-[#FFC973]/65 bg-[#0D0D10] px-4 py-2.5 text-[14px]">
            <span className="text-[#FFFFFF]">
              {t.contact.selectedTierLabel}:{' '}
              <span className="font-mono font-medium text-[#FFDC85]">{values.selectedTier}</span>
            </span>
            <button
              type="button"
              onClick={onClearTier}
              aria-label={t.contact.clearTierLabel}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#F5F2EC] transition-colors hover:text-[#FFFFFF] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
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
            className="block text-[13px] font-medium text-[#FFFFFF]"
          >
            {t.contact.nameLabel} <span className="text-[#FFDC85]">*</span>
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder={t.contact.namePlaceholder}
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
            className={`mt-2 w-full border-b bg-transparent px-0 py-3 text-[16px] text-[#FFFFFF] placeholder-[#E0D9CC] transition-colors focus:border-[#FFC973] focus:outline-none ${
              errors.name ? 'border-[#FF9F80]' : 'border-[#3E3E4C]'
            }`}
          />
          {errors.name && (
            <p id="inquiry-name-error" role="alert" className="mt-1.5 text-[13px] text-[#FFB8A0]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-phone"
            className="block text-[13px] font-medium text-[#FFFFFF]"
          >
            {t.contact.phoneLabel} <span className="text-[#FFDC85]">*</span>
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder={t.contact.phonePlaceholder}
            value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'inquiry-phone-error' : undefined}
            className={`mt-2 w-full border-b bg-transparent px-0 py-3 text-[16px] text-[#FFFFFF] placeholder-[#E0D9CC] transition-colors focus:border-[#FFC973] focus:outline-none ${
              errors.phone ? 'border-[#FF9F80]' : 'border-[#3E3E4C]'
            }`}
          />
          {errors.phone && (
            <p id="inquiry-phone-error" role="alert" className="mt-1.5 text-[13px] text-[#FFB8A0]">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-email"
            className="block text-[13px] font-medium text-[#FFFFFF]"
          >
            {t.contact.emailLabel}{' '}
            <span className="text-[#F5F2EC]">({t.contact.optionalLabel})</span>
          </label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={t.contact.emailPlaceholder}
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
            className={`mt-2 w-full border-b bg-transparent px-0 py-3 text-[16px] text-[#FFFFFF] placeholder-[#E0D9CC] transition-colors focus:border-[#FFC973] focus:outline-none ${
              errors.email ? 'border-[#FF9F80]' : 'border-[#3E3E4C]'
            }`}
          />
          {errors.email && (
            <p id="inquiry-email-error" role="alert" className="mt-1.5 text-[13px] text-[#FFB8A0]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-timeline"
            className="block text-[13px] font-medium text-[#FFFFFF]"
          >
            {t.contact.timelineLabel}
          </label>
          <select
            id="inquiry-timeline"
            name="timeline"
            value={values.timeline}
            onChange={(e) => updateField('timeline', e.target.value)}
            className="mt-2 w-full border-b border-[#3E3E4C] bg-[#08080A] px-0 py-3 text-[16px] text-[#FFFFFF] transition-colors focus:border-[#FFC973] focus:outline-none cursor-pointer"
          >
            {TIMELINE_OPTIONS.map((option, idx) => (
              <option key={option} value={option} className="bg-[#08080A] text-[#FFFFFF]">
                {t.contact.timelines[idx] ?? option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="inquiry-service"
          className="block text-[13px] font-medium text-[#FFFFFF]"
        >
          {t.contact.serviceLabel}
        </label>
        <select
          id="inquiry-service"
          name="service"
          value={values.service}
          onChange={(e) => updateField('service', e.target.value as ProjectServiceType)}
          className="mt-2 w-full border-b border-[#3E3E4C] bg-[#08080A] px-0 py-3 text-[16px] text-[#FFFFFF] transition-colors focus:border-[#FFC973] focus:outline-none cursor-pointer"
        >
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option} className="bg-[#08080A] text-[#FFFFFF]">
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6">
        <label
          htmlFor="inquiry-message"
          className="block text-[13px] font-medium text-[#FFFFFF]"
        >
          {t.contact.messageLabel}{' '}
          <span className="text-[#F5F2EC]">({t.contact.optionalLabel})</span>
        </label>
        <textarea
          id="inquiry-message"
          name="message"
          rows={3}
          placeholder={t.contact.messagePlaceholder}
          value={values.message}
          onChange={(e) => updateField('message', e.target.value)}
          className="mt-2 w-full resize-none border-b border-[#3E3E4C] bg-transparent px-0 py-3 text-[16px] leading-relaxed text-[#FFFFFF] placeholder-[#E0D9CC] transition-colors focus:border-[#FFC973] focus:outline-none"
        />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <MagneticButton strength={0.2}>
          <button
            type="submit"
            disabled={submitState === 'submitting'}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FFFFFF] px-7 py-3.5 text-[14px] font-semibold text-[#000000] transition-colors duration-200 hover:bg-[#FFC973] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
          >
            {submitState === 'submitting' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{t.contact.submittingCta}</span>
              </>
            ) : (
              <>
                <span>{t.contact.submitCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </MagneticButton>

        <span className="text-[13px] text-[#F5F2EC]">{t.contact.replyNote}</span>
      </div>
    </form>
  );
}

