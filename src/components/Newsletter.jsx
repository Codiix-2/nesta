"use client";

import { useRef, useState } from "react";
import Icon from "./Icon";

/**
 * Newsletter sign-up.
 *
 * Same anti-spam posture as the contact form: a honeypot field, a minimum
 * time-on-form, and server-side validation, no third-party captcha for what is
 * a single email field.
 */
export default function Newsletter({ locale, dict, tone = "dark" }) {
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const mountedAt = useRef(Date.now());
  const dark = tone === "dark";

  async function onSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError(dict.newsletter.invalidEmail);
      setState("error");
      return;
    }

    setState("sending");
    setError("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name: String(form.get("name") ?? ""),
          locale,
          company: String(form.get("company") ?? ""),
          elapsed: Date.now() - mountedAt.current,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setState("success");
        return;
      }
      setError(
        data.reason === "duplicate"
          ? dict.newsletter.alreadySubscribed
          : data.reason === "invalid_email"
            ? dict.newsletter.invalidEmail
            : dict.newsletter.error,
      );
      setState("error");
    } catch {
      setError(dict.newsletter.error);
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div
        className={`flex items-start gap-4 border-t pt-6 ${dark ? "border-gold/40 text-bone" : "border-gold text-charcoal"}`}
        role="status"
      >
        <span className="bg-gold mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full text-white">
          <Icon name="check" size={18} strokeWidth={2} />
        </span>
        <div>
          <p className="font-display text-xl">{dict.newsletter.successTitle}</p>
          <p className={`mt-1 text-sm ${dark ? "text-sand/80" : "text-slate"}`}>
            {dict.newsletter.successBody}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="nl-name">
          {dict.newsletter.namePlaceholder}
        </label>
        <input
          id="nl-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder={dict.newsletter.namePlaceholder}
          className={`field sm:w-44 sm:shrink-0 ${dark ? "text-bone placeholder:text-sand/45 border-white/20 bg-white/5" : ""}`}
        />

        <label className="sr-only" htmlFor="nl-email">
          {dict.newsletter.placeholder}
        </label>
        <input
          id="nl-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder={dict.newsletter.placeholder}
          aria-invalid={state === "error" || undefined}
          className={`field min-w-0 flex-1 sm:min-w-[14rem] ${dark ? "text-bone placeholder:text-sand/45 border-white/20 bg-white/5" : ""}`}
        />

        {/* Spam trap: a real field name bots like to fill, hidden from people. */}
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="nl-company">Company</label>
          <input id="nl-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <button type="submit" disabled={state === "sending"} className="btn btn-gold shrink-0">
          {state === "sending" ? dict.newsletter.sending : dict.newsletter.submit}
        </button>
      </div>

      {state === "error" && error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}

      <p className={`mt-3 text-xs ${dark ? "text-sand/55" : "text-slate/75"}`}>
        {dict.newsletter.consent}
      </p>
    </form>
  );
}
