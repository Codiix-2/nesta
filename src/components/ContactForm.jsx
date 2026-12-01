"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { site } from "@/lib/site";

const SUBJECTS = ["reservation", "event", "boutique", "job", "other"];

/**
 * The contact form.
 *
 * Anti-spam is layered and invisible to the guest: a honeypot field, the time
 * between mount and submit, a server-side rate limit and content heuristics.
 * No captcha, a restaurant cannot afford to lose a booking to a failed puzzle.
 * Cloudflare Turnstile can be switched on later by setting
 * `NEXT_PUBLIC_TURNSTILE_SITE_KEY`; the widget then renders and the server
 * starts requiring it, with no other change.
 *
 * The subject can be preselected through `?subject=event`, which is how the
 * events page hands a visitor over with their intent intact.
 */
export default function ContactForm({ locale, dict }) {
  const searchParams = useSearchParams();
  const [state, setState] = useState("idle");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const mountedAt = useRef(Date.now());
  const successRef = useRef(null);

  const initialSubject = SUBJECTS.includes(searchParams?.get("subject"))
    ? searchParams.get("subject")
    : "reservation";
  const [subject, setSubject] = useState(initialSubject);

  const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!turnstileKey) return;
    if (document.querySelector("script[data-turnstile]")) return;
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.defer = true;
    script.dataset.turnstile = "true";
    document.head.appendChild(script);
  }, [turnstileKey]);

  // Move focus to the confirmation so a screen reader announces the result.
  useEffect(() => {
    if (state === "success") successRef.current?.focus();
  }, [state]);

  const t = dict.contact.form;
  // "Event" and "reservation" are the two subjects where a date and a headcount
  // actually matter; asking everyone for them would be noise.
  const wantsDetails = subject === "event" || subject === "reservation";

  function validate(data) {
    const next = {};
    if (!data.name.trim()) next.name = t.required;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) next.email = t.invalidEmail;
    if (data.message.trim().length < 10) next.message = t.tooShort;
    if (!data.consent) next.consent = t.required;
    return next;
  }

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = new FormData(form);

    const data = {
      name: String(raw.get("name") ?? ""),
      email: String(raw.get("email") ?? ""),
      phone: String(raw.get("phone") ?? ""),
      subject,
      date: String(raw.get("date") ?? ""),
      guests: String(raw.get("guests") ?? ""),
      message: String(raw.get("message") ?? ""),
      consent: raw.get("consent") === "on",
      company: String(raw.get("company") ?? ""),
      turnstileToken: String(raw.get("cf-turnstile-response") ?? ""),
      locale,
      elapsed: Date.now() - mountedAt.current,
    };

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      form.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    setState("sending");
    setFormError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await response.json().catch(() => ({}));

      if (response.ok) {
        setState("success");
        form.reset();
        return;
      }

      setFormError(
        body.reason === "rate_limited"
          ? t.rateLimited
          : body.reason === "spam"
            ? t.spam.replace("{phone}", site.phone.display)
            : t.errorBody.replace("{phone}", site.phone.display),
      );
      setState("error");
    } catch {
      setFormError(t.errorBody.replace("{phone}", site.phone.display));
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="border-gold border-t pt-10 text-center"
      >
        <span className="bg-gold mx-auto flex size-14 items-center justify-center rounded-full text-white">
          <Icon name="check" size={26} strokeWidth={2} />
        </span>
        <h3 className="font-display text-ink mt-5 text-2xl">{t.successTitle}</h3>
        <p className="text-slate mx-auto mt-2 max-w-sm text-sm">{t.successBody}</p>
        <button type="button" onClick={() => setState("idle")} className="btn btn-outline mt-7">
          {t.submit}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="field-label">
            {t.name} *
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "cf-name-error" : undefined}
            className="field"
          />
          {errors.name ? (
            <p id="cf-name-error" className="field-error">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="cf-email" className="field-label">
            {t.email} *
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "cf-email-error" : undefined}
            className="field"
          />
          {errors.email ? (
            <p id="cf-email-error" className="field-error">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="cf-phone" className="field-label">
            {t.phoneOptional}
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            className="field"
          />
        </div>

        <div>
          <label htmlFor="cf-subject" className="field-label">
            {t.subject}
          </label>
          <select
            id="cf-subject"
            name="subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className="field field-select"
          >
            {SUBJECTS.map((key) => (
              <option key={key} value={key}>
                {t.subjectOptions[key]}
              </option>
            ))}
          </select>
        </div>

        {wantsDetails ? (
          <>
            <div>
              <label htmlFor="cf-date" className="field-label">
                {t.date}
              </label>
              <input id="cf-date" name="date" type="date" className="field" />
            </div>
            <div>
              <label htmlFor="cf-guests" className="field-label">
                {t.guests}
              </label>
              <input
                id="cf-guests"
                name="guests"
                type="number"
                min="1"
                max="200"
                inputMode="numeric"
                className="field"
              />
            </div>
          </>
        ) : null}
      </div>

      <div>
        <label htmlFor="cf-message" className="field-label">
          {t.message} *
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={6}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "cf-message-error" : undefined}
          className="field resize-y"
        />
        {errors.message ? (
          <p id="cf-message-error" className="field-error">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Spam trap. Hidden from sight and from assistive technology alike. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {turnstileKey ? (
        <div
          className="cf-turnstile"
          data-sitekey={turnstileKey}
          data-theme="light"
          data-size="flexible"
        />
      ) : null}

      <div>
        <label
          htmlFor="cf-consent"
          className="text-slate flex cursor-pointer items-start gap-3 text-sm"
        >
          <input
            id="cf-consent"
            name="consent"
            type="checkbox"
            required
            aria-invalid={Boolean(errors.consent)}
            className="mt-0.5 size-5 shrink-0 accent-[var(--color-gold)]"
          />
          <span>{t.consent} *</span>
        </label>
        {errors.consent ? <p className="field-error">{errors.consent}</p> : null}
      </div>

      {state === "error" && formError ? (
        <p
          role="alert"
          className="border border-[#d8a9a4] bg-[#fdf3f2] px-4 py-3 text-sm text-[#a33a33]"
        >
          <strong className="block font-bold">{t.errorTitle}</strong>
          {formError}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={state === "sending"}
          className="btn btn-gold w-full sm:w-auto"
        >
          {state === "sending" ? t.sending : t.submit}
          {state === "sending" ? null : <Icon name="arrowRight" size={15} />}
        </button>
        <p className="text-slate/70 flex items-center gap-2 text-xs">
          <Icon name="check" size={13} className="text-gold" />
          {t.antiSpamNote}
        </p>
      </div>
    </form>
  );
}
