import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Radio,
  Send,
  Shield,
  Sparkles,
  User,
  Users,
  Video,
  Webhook,
} from 'lucide-react';
import {
  isWebhookConfigured,
  submitRegistrationToWebhook,
} from '../config/webhook';
import type {
  EventPreferenceOption,
  FanRegistrationPayload,
  FavouriteCharacterOption,
} from '../types/portal';
import { Reveal } from './Reveal';

const CHARACTER_OPTIONS: FavouriteCharacterOption[] = [
  'Doctor Doom',
  'Doctor Strange',
  'Thor',
  'Captain America',
  'Loki',
  'Other',
];

interface FormValues {
  fullName: string;
  email: string;
  phoneNumber: string;
  favouriteCharacter: FavouriteCharacterOption;
  eventPreference: EventPreferenceOption;
  reasonToJoin: string;
  agreedToParticipate: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface FanEventSectionProps {
  preselectedCharacter?: FavouriteCharacterOption | null;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  phoneNumber: '',
  favouriteCharacter: 'Doctor Doom',
  eventPreference: 'Online',
  reasonToJoin: '',
  agreedToParticipate: false,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full Name is required.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter at least 2 characters for your name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email Address is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g., name@example.com).';
  }

  const digitsOnly = values.phoneNumber.replace(/\D/g, '');
  if (!values.phoneNumber.trim()) {
    errors.phoneNumber = 'Phone Number is required.';
  } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phoneNumber = 'Please enter a valid phone number (7 to 15 digits).';
  }

  if (!values.agreedToParticipate) {
    errors.agreedToParticipate = 'Please agree to participate in this fan event before registering.';
  }

  return errors;
}

export function FanEventSection({ preselectedCharacter }: FanEventSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<FanRegistrationPayload | null>(null);
  const [submissionMode, setSubmissionMode] = useState<'webhook' | 'preview' | null>(null);

  useEffect(() => {
    if (preselectedCharacter) {
      setValues((prev) => ({
        ...prev,
        favouriteCharacter: preselectedCharacter,
      }));
    }
  }, [preselectedCharacter]);

  const webhookReady = isWebhookConfigured();

  const updateField = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (touched[field]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prevent duplicate submissions while a request is already in flight
    if (isSubmitting) return;

    setSubmitError(null);
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      email: true,
      phoneNumber: true,
      favouriteCharacter: true,
      eventPreference: true,
      reasonToJoin: true,
      agreedToParticipate: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const now = new Date();
    const localDate = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0'),
    ].join('-');

    const payload: FanRegistrationPayload = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phoneNumber: values.phoneNumber.trim(),
      favouriteCharacter: values.favouriteCharacter,
      eventPreference: values.eventPreference,
      reasonToJoin: values.reasonToJoin.trim(),
      agreedToParticipate: values.agreedToParticipate,
      date: localDate,
      submittedAt: now.toISOString(),
      sourcePortal: 'avengers-doomsday-fan-portal',
    };

    setIsSubmitting(true);
    try {
      const result = await submitRegistrationToWebhook(payload);
      setSubmittedPayload(payload);
      setSubmissionMode(result.mode);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to submit registration right now. Please try again.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetRegistration = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setSubmitError(null);
    setSubmittedPayload(null);
    setSubmissionMode(null);
  };

  return (
    <section
      id="fan-event"
      className="relative py-24 sm:py-28 bg-gradient-to-b from-[#07070a] via-[#11080b] to-[#060608] overflow-hidden"
    >
      {/* Dramatic crimson/gold background glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-red-800/20 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-amber-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-red-400">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              Community Gathering
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[0.06em] text-white">
              JOIN THE <span className="text-red-500">FAN EVENT</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300/85 leading-relaxed">
              Reserve your spot for our unofficial Avengers: Doomsday community celebration—connect
              with fellow fans online or at a local meetup.
            </p>
          </div>
        </Reveal>

        <div className="divider-metallic my-12" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Event Overview Column */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-800/90 bg-gradient-to-b from-zinc-900/90 to-[#09090d] p-6 sm:p-8 shadow-[0_16px_45px_rgba(0,0,0,0.55)]">
              <div className="inline-flex items-center gap-2 rounded-full border border-red-500/35 bg-red-950/50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-red-300">
                <Radio className="h-3.5 w-3.5 text-red-400" />
                Fan Event Highlights
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Assemble With Fellow Fans
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300/85">
                Whether you tune in from home or join an in-person community screening meetup,
                registered participants receive event schedules, trivia rounds, and fan showcase
                invitations.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-white/5 bg-white/[0.03] p-4">
                  <Video className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Online Experience</h4>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                      Live countdown stream, multiverse trivia battles, and global fan chat panels.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/5 bg-white/[0.03] p-4">
                  <MapPin className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Offline Meetup</h4>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                      Local fan-organized gathering with cosplay photo moments and watch-party
                      coordination.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/5 bg-white/[0.03] p-4">
                  <Users className="h-5 w-5 text-slate-300 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Community First</h4>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                      100% unofficial fan-run event. Respectful, spoiler-conscious participation for
                      all attendees.
                    </p>
                  </div>
                </div>
              </div>

              {/* n8n Integration Readiness Status */}
              <div className="mt-6 rounded-xl border border-slate-700/70 bg-zinc-950/90 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-200">
                  <Webhook className="h-4 w-4 text-amber-400" />
                  <span>n8n Webhook Integration</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {webhookReady ? (
                    <>
                      Live n8n webhook connected — registrations are dispatched directly via HTTP{' '}
                      <code className="text-emerald-300">POST</code> JSON.
                    </>
                  ) : (
                    <>
                      Structured JSON <code className="text-amber-300">POST</code> payload ready.
                      Set <code className="text-amber-300">VITE_N8N_WEBHOOK_URL</code> or edit{' '}
                      <code className="text-amber-300">src/config/webhook.ts</code> to connect your
                      live n8n workflow.
                    </>
                  )}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Registration Form Column */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="relative rounded-2xl border border-red-500/35 bg-gradient-to-b from-zinc-900/95 via-[#0c0c11] to-[#08080b] p-6 sm:p-9 shadow-[0_20px_60px_rgba(0,0,0,0.75)]">
              {/* Top subtle metallic highlight */}
              <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />

              {submittedPayload ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-950/60 shadow-[0_0_30px_rgba(16,185,129,0.25)]">
                    <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                  </div>

                  <h3 className="mt-6 font-display text-2xl sm:text-3xl font-extrabold text-white">
                    Registration Successful! Welcome to the Avengers Fan Event.
                  </h3>

                  <p className="mt-3 text-sm text-slate-300 max-w-lg mx-auto">
                    Thank you, <span className="font-semibold text-white">{submittedPayload.fullName}</span>.
                    Your registration details have been recorded
                    {submissionMode === 'webhook'
                      ? ' and delivered to the event webhook.'
                      : ' (local preview mode — configure N8N_WEBHOOK_URL in src/config/webhook.ts to dispatch live HTTP POST requests).'}
                  </p>

                  {/* Structured payload confirmation preview */}
                  <div className="mt-7 rounded-xl border border-slate-800 bg-zinc-950/80 p-5 text-left text-xs sm:text-sm space-y-2 max-w-lg mx-auto">
                    <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                      <span className="text-slate-400">Email</span>
                      <span className="font-medium text-slate-100">{submittedPayload.email}</span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                      <span className="text-slate-400">Phone</span>
                      <span className="font-medium text-slate-100">
                        {submittedPayload.phoneNumber}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                      <span className="text-slate-400">Favourite Character</span>
                      <span className="font-semibold text-amber-300">
                        {submittedPayload.favouriteCharacter}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                      <span className="text-slate-400">Event Preference</span>
                      <span className="font-semibold text-red-300">
                        {submittedPayload.eventPreference}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-400">Submission Date</span>
                      <span className="font-medium text-slate-100">{submittedPayload.date}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={resetRegistration}
                    className="mt-7 inline-flex items-center justify-center rounded-md border border-slate-600/80 bg-zinc-900 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-slate-200 hover:border-amber-400/60 hover:text-white transition-colors cursor-pointer"
                  >
                    Register Another Participant
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <h3 className="font-heading text-2xl font-bold uppercase tracking-wide text-white">
                        Fan Event Registration
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Fields marked with <span className="text-red-400">*</span> are required.
                      </p>
                    </div>
                    <Shield className="h-6 w-6 text-red-500/80" />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-lg border border-red-500/60 bg-red-950/60 p-4 text-sm text-red-100"
                    >
                      <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Registration Could Not Be Completed</p>
                        <p className="mt-0.5 text-xs text-red-200/90">{submitError}</p>
                      </div>
                    </div>
                  )}

                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-200 mb-2"
                    >
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g., Natasha Romanoff"
                        value={values.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        onBlur={() => handleBlur('fullName')}
                        aria-invalid={Boolean(errors.fullName)}
                        className={`w-full rounded-lg border bg-zinc-950/90 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all ${
                          errors.fullName
                            ? 'border-red-500 focus:ring-red-500/30'
                            : 'border-slate-700/80 focus:border-amber-400/70 focus:ring-amber-400/20'
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Email & Phone grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-200 mb-2"
                      >
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="fan@example.com"
                          value={values.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          onBlur={() => handleBlur('email')}
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full rounded-lg border bg-zinc-950/90 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all ${
                            errors.email
                              ? 'border-red-500 focus:ring-red-500/30'
                              : 'border-slate-700/80 focus:border-amber-400/70 focus:ring-amber-400/20'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phoneNumber"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-200 mb-2"
                      >
                        Phone Number <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          id="phoneNumber"
                          name="phoneNumber"
                          type="tel"
                          required
                          autoComplete="tel"
                          placeholder="+1 (555) 234-5678"
                          value={values.phoneNumber}
                          onChange={(e) => updateField('phoneNumber', e.target.value)}
                          onBlur={() => handleBlur('phoneNumber')}
                          aria-invalid={Boolean(errors.phoneNumber)}
                          className={`w-full rounded-lg border bg-zinc-950/90 py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all ${
                            errors.phoneNumber
                              ? 'border-red-500 focus:ring-red-500/30'
                              : 'border-slate-700/80 focus:border-amber-400/70 focus:ring-amber-400/20'
                          }`}
                        />
                      </div>
                      {errors.phoneNumber && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.phoneNumber}</p>
                      )}
                    </div>
                  </div>

                  {/* Favourite Character Dropdown */}
                  <div>
                    <label
                      htmlFor="favouriteCharacter"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-200 mb-2"
                    >
                      Favourite Character
                    </label>
                    <select
                      id="favouriteCharacter"
                      name="favouriteCharacter"
                      value={values.favouriteCharacter}
                      onChange={(e) =>
                        updateField(
                          'favouriteCharacter',
                          e.target.value as FavouriteCharacterOption,
                        )
                      }
                      className="w-full rounded-lg border border-slate-700/80 bg-zinc-950/90 px-4 py-3 text-sm text-white focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition-all cursor-pointer"
                    >
                      {CHARACTER_OPTIONS.map((char) => (
                        <option key={char} value={char} className="bg-zinc-950 text-white">
                          {char}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Event Preference Radio Buttons */}
                  <fieldset>
                    <legend className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-200 mb-2.5">
                      Event Preference
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {(['Online', 'Offline'] as EventPreferenceOption[]).map((option) => {
                        const checked = values.eventPreference === option;
                        return (
                          <label
                            key={option}
                            className={`flex items-center justify-between rounded-lg border px-4 py-3.5 cursor-pointer transition-all ${
                              checked
                                ? 'border-red-500/80 bg-red-950/40 text-white shadow-[0_0_20px_rgba(220,38,38,0.2)]'
                                : 'border-slate-700/80 bg-zinc-950/80 text-slate-300 hover:border-slate-500'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <input
                                type="radio"
                                name="eventPreference"
                                value={option}
                                checked={checked}
                                onChange={() => updateField('eventPreference', option)}
                                className="h-4 w-4 accent-red-600 cursor-pointer"
                              />
                              <div>
                                <span className="block text-sm font-semibold">{option}</span>
                                <span className="block text-[11px] text-slate-400">
                                  {option === 'Online'
                                    ? 'Virtual stream & trivia'
                                    : 'In-person fan meetup'}
                                </span>
                              </div>
                            </div>
                            {option === 'Online' ? (
                              <Video className="h-4 w-4 text-amber-300/80" />
                            ) : (
                              <MapPin className="h-4 w-4 text-red-400/80" />
                            )}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Why do you want to join? */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="reasonToJoin"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-200"
                      >
                        Why do you want to join?{' '}
                        <span className="text-slate-400 font-normal normal-case">(Optional)</span>
                      </label>
                      <span className="text-[11px] text-slate-500">
                        {values.reasonToJoin.length}/400
                      </span>
                    </div>
                    <textarea
                      id="reasonToJoin"
                      name="reasonToJoin"
                      rows={3}
                      maxLength={400}
                      placeholder="Share your favorite Avengers moment or what excites you most about Doomsday..."
                      value={values.reasonToJoin}
                      onChange={(e) => updateField('reasonToJoin', e.target.value)}
                      className="w-full rounded-lg border border-slate-700/80 bg-zinc-950/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/20 transition-all resize-y"
                    />
                  </div>

                  {/* Participation Agreement Checkbox */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        id="agreedToParticipate"
                        name="agreedToParticipate"
                        type="checkbox"
                        checked={values.agreedToParticipate}
                        onChange={(e) => updateField('agreedToParticipate', e.target.checked)}
                        onBlur={() => handleBlur('agreedToParticipate')}
                        aria-invalid={Boolean(errors.agreedToParticipate)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-zinc-950 accent-red-600 cursor-pointer"
                      />
                      <span className="text-xs sm:text-sm text-slate-200">
                        I agree to participate in this fan event.{' '}
                        <span className="text-red-400">*</span>
                      </span>
                    </label>
                    {errors.agreedToParticipate && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.agreedToParticipate}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex w-full items-center justify-center gap-2.5 rounded-lg bg-gradient-to-r from-red-700 via-red-600 to-red-800 px-6 py-4 text-sm font-extrabold uppercase tracking-[0.18em] text-white border border-red-400/50 shadow-[0_0_28px_rgba(220,38,38,0.45)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(239,68,68,0.75)] hover:border-amber-300/70 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-amber-300" />
                        <span>SUBMITTING REGISTRATION...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-amber-300 transition-transform duration-300 group-hover:translate-x-0.5" />
                        <span>REGISTER NOW</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
