"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, Loader2, AlertCircle, Phone } from "lucide-react";
import { damageTypes, emergencyLevels, site } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors([]);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("submitting");
    startTransition(async () => {
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const json = await res.json();

        if (!res.ok || !json.ok) {
          setStatus("error");
          setErrors(json.errors ?? ["Something went wrong. Please call us instead."]);
          return;
        }

        setStatus("success");
        form.reset();
      } catch {
        setStatus("error");
        setErrors(["Network error. Please call us instead."]);
      }
    });
  }

  if (status === "success") {
    return (
      <div className="card flex flex-col items-center gap-3 py-12 text-center">
        <CheckCircle2 className="h-12 w-12 text-copper-400" aria-hidden="true" />
        <h3 className="text-xl font-bold text-white">Message received</h3>
        <p className="max-w-md prose-quiet">
          Thanks — our dispatcher has your information and will reach out shortly. For an active
          emergency right now, call us directly.
        </p>
        <a href={site.phoneHref} className="btn-primary mt-3">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {site.phone}
        </a>
      </div>
    );
  }

  const submitting = status === "submitting" || isPending;

  return (
    <form onSubmit={onSubmit} className="card space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label-field">
            Full name <span className="text-copper-400">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="input-field"
            placeholder="Jane Smith"
          />
        </div>
        <div>
          <label htmlFor="phone" className="label-field">
            Phone <span className="text-copper-400">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            className="input-field"
            placeholder="(984) 555-0100"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="label-field">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className="input-field"
            placeholder="you@email.com"
          />
        </div>
        <div>
          <label htmlFor="address" className="label-field">
            Property address
          </label>
          <input
            id="address"
            name="address"
            type="text"
            autoComplete="street-address"
            className="input-field"
            placeholder="123 Main St, Cary NC"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="damageType" className="label-field">
            Damage type <span className="text-copper-400">*</span>
          </label>
          <select id="damageType" name="damageType" required defaultValue="" className="input-field">
            <option value="" disabled>
              Select one…
            </option>
            {damageTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="emergencyLevel" className="label-field">
            Urgency <span className="text-copper-400">*</span>
          </label>
          <select
            id="emergencyLevel"
            name="emergencyLevel"
            required
            defaultValue=""
            className="input-field"
          >
            <option value="" disabled>
              Select one…
            </option>
            {emergencyLevels.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="label-field">
          What happened?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="input-field resize-y"
          placeholder="Tell us briefly what's going on — when it started, what's wet/burned/damaged, and any safety concerns."
        />
      </div>

      {errors.length > 0 && (
        <div
          className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Please fix the following:</p>
            <ul className="mt-1 list-disc pl-5">
              {errors.map((err) => (
                <li key={err}>{err}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-navy-400">
          For an active emergency right now, call{" "}
          <a href={site.phoneHref} className="font-semibold text-copper-300">
            {site.phone}
          </a>
          . This form is monitored 24/7.
        </p>
        <button type="submit" disabled={submitting} className="btn-primary disabled:opacity-60">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            "Send request"
          )}
        </button>
      </div>
    </form>
  );
}
