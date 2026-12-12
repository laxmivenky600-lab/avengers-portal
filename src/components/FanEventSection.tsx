import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Shield,
  User,
  Users,
  Video,
} from 'lucide-react';
import { submitRegistrationToWebhook } from '../config/webhook';
import type {
  EventPreferenceOption,
  FanRegistrationPayload,
  FavouriteCharacterOption,
} from '../types/portal';
import type { EventLocationCity } from './EventDetailsSection';
import { Reveal } from './Reveal';

const CHARACTER_OPTIONS: FavouriteCharacterOption[] = [
  'Doctor Doom',
  'Doctor Strange',
  'Thor',
  'Captain America',
  'Loki',
  'Other',
];

const LOCATION_OPTIONS: EventLocationCity[] = [
  'Hyderabad',
  'Bengaluru',
  'Guntur',
  'Vijayawada',
];

interface FormValues {
  fullName: string;
  email: string;
  phoneNumber: string;
  favouriteCharacter: FavouriteCharacterOption;
  eventLocation: EventLocationCity | '';
  eventPreference: EventPreferenceOption;
  reasonToJoin: string;
  agreedToParticipate: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface FanEventSectionProps {
  preselectedCharacter?: FavouriteCharacterOption | null;
  preselectedLocation?: EventLocationCity | null;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  phoneNumber: '',
  favouriteCharacter: 'Doctor Doom',
  eventLocation: '',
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

  if (!values.eventLocation) {
    errors.eventLocation = 'Please select an Event Location.';
  }

  if (!values.agreedToParticipate) {
    errors.agreedToParticipate = 'Please agree to participate in this fan event before registering.';
  }

  return errors;
}

export function FanEventSection({
  preselectedCharacter,
  preselectedLocation,
}: FanEventSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<FanRegistrationPayload | null>(null);
  const [submittedLocation, setSubmittedLocation] = useState<EventLocationCity | null>(null);
  const [submissionMode, setSubmissionMode] = useState<'webhook' | null>(null);

  useEffect(() => {
    if (preselectedCharacter) {
      setValues((prev) => ({
        ...prev,
        favouriteCharacter: preselectedCharacter,
      }));
    }
  }, [preselectedCharacter]);

  useEffect(() => {
    if (preselectedLocation) {
      setValues((prev) => ({
        ...prev,
        eventLocation: preselectedLocation,
      }));
      setErrors((prev) => ({ ...prev, eventLocation: undefined }));
    }
  }, [preselectedLocation]);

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
      eventLocation: true,
      eventPreference: true,
      reasonToJoin: true,
      agreedToParticipate: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const chosenLocation = values.eventLocation as EventLocationCity;
    const payload: FanRegistrationPayload = {
      'Full Name': values.fullName.trim(),
      'Email Address': values.email.trim(),
      'Phone Number': values.phoneNumber.trim(),
      'Favourite Character': values.favouriteCharacter,
      'Event Preference': values.eventPreference,
      'Why do you want to join?': values.reasonToJoin.trim(),
    };

    setIsSubmitting(true);
    try {
      const result = await submitRegistrationToWebhook(payload);
      setSubmittedPayload(payload);
      setSubmittedLocation(chosenLocation);
      setSubmissionMode(result.mode);
      // Clear form state after successful HTTP response
      setValues(INITIAL_VALUES);
      setErrors({});
      setTouched({});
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
    setSubmittedLocation(null);
    setSubmissionMode(null);
  };

  return (
    <section
      id="register"
      className="relative py-24 sm:py-28 bg-gradient-to-b from-[#060807] via-[#0a0f0d] to-[#050706] overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-[#2a4536]/15 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8cad99]">
              Event Pass
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[0.06em] text-white">
              REGISTER FOR THE EVENT
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300/85 leading-relaxed">
              Submit your details below to reserve your place in our unofficial Avengers: Doomsday
              fan celebration.
            </p>
          </div>
        </Reveal>

        <div className="divider-metallic my-12" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Summary Column */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#111614] to-[#080a09] p-6 sm:p-8 shadow-[0_16px_45px_rgba(0,0,0,0.55)]">
              <span className="inline-block rounded border border-[#7ca38b]/35 bg-[#15201a] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b4cbbd]">
                Attendance Formats
              </span>

              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Choose Your Experience
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300/85">
                Pick your preferred city (Hyderabad, Bengaluru, Guntur, or Vijayawada) and choose
                Online or Offline participation.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-white/8 bg-white/[0.025] p-4">
                  <Video className="h-5 w-5 text-[#9cb8a6] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Online Session</h4>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                      Watch-along countdown, trivia rounds, and digital community discussion.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/8 bg-white/[0.025] p-4">
                  <MapPin className="h-5 w-5 text-[#9cb8a6] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">City Meetups (4 Cities)</h4>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                      Hyderabad, Bengaluru, Guntur, and Vijayawada fan gatherings with exact venues
                      announced after confirmation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/8 bg-white/[0.025] p-4">
                  <Users className="h-5 w-5 text-slate-300 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Confirmation Email</h4>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                      Once registered, confirmation details are sent to your provided email
                      address.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Registration Form Column */}
          <Reveal delayMs={90} className="lg:col-span-7">
            <div className="relative rounded-2xl border border-white/15 bg-gradient-to-b from-[#121715] via-[#0c100e] to-[#080a09] p-6 sm:p-9 shadow-[0_20px_60px_rgba(0,0,0,0.72)]">
              <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#8eb39c]/65 to-transparent" />

              {submittedPayload ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#7ca38b]/50 bg-[#14231b]">
                    <CheckCircle2 className="h-8 w-8 text-[#9cb8a6]" />
                  </div>

                  <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-white">
                    Registration Successful! Welcome to the Avengers Fan Event.
                  </h3>

                  <p className="mt-3 text-sm text-slate-300 max-w-lg mx-auto">
                    Thank you,{' '}
                    <span className="font-semibold text-white">
                      {submittedPayload['Full Name']}
                    </span>
                    . Your registration details have been recorded
                    {submissionMode === 'webhook'
                      ? ' and delivered to the event webhook.'
                      : '.'}
                  </p>

                  {/* Structured confirmation summary */}
                  <div className="mt-7 rounded-xl border border-white/10 bg-[#070908]/90 p-5 text-left text-xs sm:text-sm space-y-2.5 max-w-lg mx-auto">
                    <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                      <span className="text-slate-400">Email</span>
                      <span className="font-medium text-slate-100">
                        {submittedPayload['Email Address']}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                      <span className="text-slate-400">Phone</span>
                      <span className="font-medium text-slate-100">
                        {submittedPayload['Phone Number']}
                      </span>
                    </div>
                    {submittedLocation && (
                      <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                        <span className="text-slate-400">Event Location</span>
                        <span className="font-semibold text-[#b4cbbd]">
                          {submittedLocation}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                      <span className="text-slate-400">Favourite Character</span>
                      <span className="font-semibold text-[#b4cbbd]">
                        {submittedPayload['Favourite Character']}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-400">Event Preference</span>
                      <span className="font-semibold text-white">
                        {submittedPayload['Event Preference']}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={resetRegistration}
                    className="mt-7 inline-flex items-center justify-center rounded-md border border-white/20 bg-white/[0.04] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-200 hover:border-[#7ca38b]/60 hover:text-white transition-colors cursor-pointer"
                  >
                    Register Another Participant
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <h3 className="font-heading text-2xl font-semibold uppercase tracking-wide text-white">
                        Fan Event Registration
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Fields marked with <span className="text-[#9cb8a6]">*</span> are required.
                      </p>
                    </div>
                    <Shield className="h-6 w-6 text-[#7ca38b]/80" />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-lg border border-rose-500/50 bg-rose-950/50 p-4 text-sm text-rose-100"
                    >
                      <AlertCircle className="h-5 w-5 text-rose-300 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Registration Could Not Be Completed</p>
                        <p className="mt-0.5 text-xs text-rose-200/90">{submitError}</p>
                      </div>
                    </div>
                  )}

                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200 mb-2"
                    >
                      Full Name <span className="text-[#9cb8a6]">*</span>
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g., Rahul Kumar"
                        value={values.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        onBlur={() => handleBlur('fullName')}
                        aria-invalid={Boolean(errors.fullName)}
                        className={`w-full rounded-lg border bg-[#070908] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all ${
                          errors.fullName
                            ? 'border-rose-500 focus:ring-rose-500/25'
                            : 'border-white/15 focus:border-[#7ca38b] focus:ring-[#7ca38b]/20'
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-rose-300">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Email & Phone grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200 mb-2"
                      >
                        Email Address <span className="text-[#9cb8a6]">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="name@example.com"
                          value={values.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          onBlur={() => handleBlur('email')}
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full rounded-lg border bg-[#070908] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all ${
                            errors.email
                              ? 'border-rose-500 focus:ring-rose-500/25'
                              : 'border-white/15 focus:border-[#7ca38b] focus:ring-[#7ca38b]/20'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phoneNumber"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200 mb-2"
                      >
                        Phone Number <span className="text-[#9cb8a6]">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          id="phoneNumber"
                          name="phoneNumber"
                          type="tel"
                          required
                          autoComplete="tel"
                          placeholder="+91 98765 43210"
                          value={values.phoneNumber}
                          onChange={(e) => updateField('phoneNumber', e.target.value)}
                          onBlur={() => handleBlur('phoneNumber')}
                          aria-invalid={Boolean(errors.phoneNumber)}
                          className={`w-full rounded-lg border bg-[#070908] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all ${
                            errors.phoneNumber
                              ? 'border-rose-500 focus:ring-rose-500/25'
                              : 'border-white/15 focus:border-[#7ca38b] focus:ring-[#7ca38b]/20'
                          }`}
                        />
                      </div>
                      {errors.phoneNumber && (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.phoneNumber}</p>
                      )}
                    </div>
                  </div>

                  {/* Event Location & Favourite Character grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="eventLocation"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200 mb-2"
                      >
                        Event Location <span className="text-[#9cb8a6]">*</span>
                      </label>
                      <div className="relative">
                        <MapPin className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <select
                          id="eventLocation"
                          name="eventLocation"
                          required
                          value={values.eventLocation}
                          onChange={(e) =>
                            updateField('eventLocation', e.target.value as EventLocationCity | '')
                          }
                          onBlur={() => handleBlur('eventLocation')}
                          aria-invalid={Boolean(errors.eventLocation)}
                          className={`w-full rounded-lg border bg-[#070908] py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 transition-all cursor-pointer ${
                            errors.eventLocation
                              ? 'border-rose-500 focus:ring-rose-500/25'
                              : 'border-white/15 focus:border-[#7ca38b] focus:ring-[#7ca38b]/20'
                          }`}
                        >
                          <option value="" className="bg-[#070908] text-slate-400">
                            Select event city...
                          </option>
                          {LOCATION_OPTIONS.map((city) => (
                            <option key={city} value={city} className="bg-[#070908] text-white">
                              {city}
                            </option>
                          ))}
                        </select>
                      </div>
                      {errors.eventLocation && (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.eventLocation}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="favouriteCharacter"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200 mb-2"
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
                        className="w-full rounded-lg border border-white/15 bg-[#070908] px-4 py-3 text-sm text-white focus:border-[#7ca38b] focus:outline-none focus:ring-2 focus:ring-[#7ca38b]/20 transition-all cursor-pointer"
                      >
                        {CHARACTER_OPTIONS.map((char) => (
                          <option key={char} value={char} className="bg-[#070908] text-white">
                            {char}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Event Preference Radio Buttons */}
                  <fieldset>
                    <legend className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200 mb-2.5">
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
                                ? 'border-[#7ca38b]/75 bg-[#16221b] text-white'
                                : 'border-white/15 bg-[#070908] text-slate-300 hover:border-white/30'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <input
                                type="radio"
                                name="eventPreference"
                                value={option}
                                checked={checked}
                                onChange={() => updateField('eventPreference', option)}
                                className="h-4 w-4 accent-[#5c8970] cursor-pointer"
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
                              <Video className="h-4 w-4 text-[#9cb8a6]" />
                            ) : (
                              <MapPin className="h-4 w-4 text-[#9cb8a6]" />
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
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200"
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
                      className="w-full rounded-lg border border-white/15 bg-[#070908] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#7ca38b] focus:outline-none focus:ring-2 focus:ring-[#7ca38b]/20 transition-all resize-y"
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
                        className="mt-0.5 h-4 w-4 rounded border-white/25 bg-[#070908] accent-[#5c8970] cursor-pointer"
                      />
                      <span className="text-xs sm:text-sm text-slate-200">
                        I agree to participate in this fan event.{' '}
                        <span className="text-[#9cb8a6]">*</span>
                      </span>
                    </label>
                    {errors.agreedToParticipate && (
                      <p className="mt-1.5 text-xs text-rose-300">{errors.agreedToParticipate}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex w-full items-center justify-center gap-2.5 rounded-lg border border-[#84a993]/55 bg-gradient-to-r from-[#1d2c24] via-[#273d31] to-[#1b2922] px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-[0_10px_28px_rgba(0,0,0,0.6)] transition-all duration-300 hover:border-[#b5d0bf] hover:from-[#24382d] hover:to-[#22342a] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-[#b4cbbd]" />
                        <span>SUBMITTING REGISTRATION...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-[#b4cbbd] transition-transform duration-300 group-hover:translate-x-0.5" />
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
