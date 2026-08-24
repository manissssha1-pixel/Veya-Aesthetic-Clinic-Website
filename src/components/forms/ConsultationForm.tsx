"use client";

import { useId, useState, type FormEvent } from "react";

type FieldName = "fullName" | "email" | "phone" | "helpWith" | "preferredContact";
type FormState = "idle" | "submitting" | "success" | "error";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  helpWith: string;
  preferredContact: "email" | "phone" | "text" | "";
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+\-()\s]{7,20}$/;

const initialValues: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  helpWith: "",
  preferredContact: "",
};

function validateField(name: FieldName, values: FormValues): string | null {
  switch (name) {
    case "fullName":
      return values.fullName.trim().length >= 2 ? null : "Please share your full name.";
    case "email":
      return EMAIL_RE.test(values.email) ? null : "Enter a valid email address.";
    case "phone":
      return PHONE_RE.test(values.phone) ? null : "Enter a valid phone number.";
    case "helpWith":
      return values.helpWith.trim().length >= 5 ? null : "Tell us a little about what you'd like help with.";
    case "preferredContact":
      return values.preferredContact ? null : "Choose how we should reach you.";
    default:
      return null;
  }
}

export function ConsultationForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [state, setState] = useState<FormState>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const formId = useId();

  const setField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleBlur = (name: FieldName) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values) ?? undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const fieldNames: FieldName[] = ["fullName", "email", "phone", "helpWith", "preferredContact"];
    const nextErrors: Partial<Record<FieldName, string>> = {};
    for (const name of fieldNames) {
      const error = validateField(name, values);
      if (error) nextErrors[name] = error;
    }

    setErrors(nextErrors);
    setTouched(Object.fromEntries(fieldNames.map((n) => [n, true])));

    if (Object.keys(nextErrors).length > 0) return;

    setState("submitting");
    setServerError(null);

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message ?? "Something went wrong. Please try again.");
      }

      setState("success");
    } catch (error) {
      setState("error");
      setServerError(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  if (state === "success") {
    return (
      <div role="status" className="rounded-[2px] border border-line bg-paper p-8 sm:p-10">
        <p className="font-display text-2xl text-charcoal">Request received.</p>
        <p className="mt-3 max-w-sm text-[0.98rem] leading-relaxed text-charcoal-soft">
          Thank you — someone from our team will reach out using your preferred contact method to schedule your
          free consultation. There&apos;s nothing else to do right now.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-[2px] border border-line bg-paper p-6 sm:p-9">
      <div className="grid gap-5">
        <Field
          id={`${formId}-fullName`}
          label="Full name"
          error={touched.fullName ? errors.fullName : undefined}
        >
          <input
            id={`${formId}-fullName`}
            name="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => setField("fullName", e.target.value)}
            onBlur={() => handleBlur("fullName")}
            aria-invalid={Boolean(touched.fullName && errors.fullName)}
            aria-describedby={touched.fullName && errors.fullName ? `${formId}-fullName-error` : undefined}
            className={inputClass(Boolean(touched.fullName && errors.fullName))}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id={`${formId}-email`} label="Email" error={touched.email ? errors.email : undefined}>
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => setField("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              aria-invalid={Boolean(touched.email && errors.email)}
              aria-describedby={touched.email && errors.email ? `${formId}-email-error` : undefined}
              className={inputClass(Boolean(touched.email && errors.email))}
            />
          </Field>

          <Field id={`${formId}-phone`} label="Phone" error={touched.phone ? errors.phone : undefined}>
            <input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => setField("phone", e.target.value)}
              onBlur={() => handleBlur("phone")}
              aria-invalid={Boolean(touched.phone && errors.phone)}
              aria-describedby={touched.phone && errors.phone ? `${formId}-phone-error` : undefined}
              className={inputClass(Boolean(touched.phone && errors.phone))}
            />
          </Field>
        </div>

        <Field
          id={`${formId}-helpWith`}
          label="What would you like help with?"
          error={touched.helpWith ? errors.helpWith : undefined}
        >
          <textarea
            id={`${formId}-helpWith`}
            name="helpWith"
            rows={3}
            maxLength={500}
            value={values.helpWith}
            onChange={(e) => setField("helpWith", e.target.value)}
            onBlur={() => handleBlur("helpWith")}
            aria-invalid={Boolean(touched.helpWith && errors.helpWith)}
            aria-describedby={touched.helpWith && errors.helpWith ? `${formId}-helpWith-error` : undefined}
            className={inputClass(Boolean(touched.helpWith && errors.helpWith))}
            placeholder="For example: uneven skin tone, breakouts, or just general guidance."
          />
        </Field>

        <fieldset>
          <legend className="mb-3 block text-sm font-medium text-charcoal">Preferred contact method</legend>
          <div className="flex flex-wrap gap-3">
            {(["email", "phone", "text"] as const).map((option) => (
              <label
                key={option}
                className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm transition-colors ${
                  values.preferredContact === option
                    ? "border-charcoal bg-charcoal text-ivory"
                    : "border-charcoal/20 text-charcoal-soft hover:border-charcoal/50"
                }`}
              >
                <input
                  type="radio"
                  name="preferredContact"
                  value={option}
                  checked={values.preferredContact === option}
                  onChange={() => setField("preferredContact", option)}
                  onBlur={() => handleBlur("preferredContact")}
                  className="sr-only"
                />
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </label>
            ))}
          </div>
          {touched.preferredContact && errors.preferredContact ? (
            <p role="alert" className="mt-2 text-sm text-accent">
              {errors.preferredContact}
            </p>
          ) : null}
        </fieldset>

        {state === "error" && serverError ? (
          <p role="alert" className="rounded-[2px] bg-accent-soft px-4 py-3 text-sm text-charcoal">
            {serverError}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={state === "submitting"}
          className="mt-2 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-charcoal px-7 py-4 text-[1rem] font-medium text-ivory transition-all duration-300 hover:bg-accent disabled:opacity-60"
        >
          {state === "submitting" ? "Sending…" : "Book My Free Consultation"}
        </button>
        <p className="text-center text-xs text-stone">No payment required. No obligation to book a treatment.</p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-charcoal">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-accent">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-[2px] border bg-ivory px-4 py-3 text-[0.98rem] text-charcoal placeholder:text-stone-light transition-colors focus:outline-none focus:border-charcoal ${
    hasError ? "border-accent" : "border-line"
  }`;
}
