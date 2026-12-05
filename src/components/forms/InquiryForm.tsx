"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/cn";

interface InquiryFormProps {
  dict: Dictionary;
  mode: "contact" | "waitlist";
  surface?: "light" | "dark";
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; isConfigNotice?: boolean };

export function InquiryForm({ dict, mode, surface = "light" }: InquiryFormProps) {
  const f = dict.forms;
  const isDark = surface === "dark";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState(f.platformOptions[0].value);
  const [topic, setTopic] = useState(f.topicOptions[0].value);
  const [storeUrl, setStoreUrl] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const trimmedEmail = email.trim();
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (name.trim().length < 2 || !isEmailValid || (mode === "contact" && message.trim().length < 10)) {
      setState({ status: "error", message: f.validationError });
      return;
    }

    setState({ status: "submitting" });

    try {
      const endpoint = mode === "contact" ? "/api/contact" : "/api/waitlist";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: trimmedEmail,
          platform,
          topic: mode === "contact" ? topic : undefined,
          storeUrl,
          message: mode === "contact" ? message : undefined,
          website: honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setState({
          status: "success",
          message: mode === "contact" ? f.successContact : f.successWaitlist,
        });
        setName("");
        setEmail("");
        setStoreUrl("");
        setMessage("");
        return;
      }

      if (data.code === "BACKEND_UNCONFIGURED") {
        setState({
          status: "error",
          message: f.unconfiguredError,
          isConfigNotice: true,
        });
        return;
      }

      setState({ status: "error", message: f.validationError });
    } catch {
      setState({ status: "error", message: f.validationError });
    }
  }

  const inputClass = cn(
    "mt-1.5 block w-full rounded-[var(--radius-md)] border px-3.5 py-2.5 text-sm transition-colors",
    isDark
      ? "border-border-dark-strong bg-obsidian text-ink-dark placeholder:text-ink-dark-muted/60 focus:border-emerald-luminous"
      : "border-border-strong bg-elevated text-ink placeholder:text-ink-muted/70 focus:border-emerald-brand"
  );

  const labelClass = cn(
    "block text-xs font-semibold",
    isDark ? "text-ink-dark" : "text-ink"
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot field hidden from human visitors */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`website-${mode}`}>Website</label>
        <input
          id={`website-${mode}`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`name-${mode}`} className={labelClass}>
            {f.nameLabel} *
          </label>
          <input
            id={`name-${mode}`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={f.namePlaceholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`email-${mode}`} className={labelClass}>
            {f.emailLabel} *
          </label>
          <input
            id={`email-${mode}`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={f.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`platform-${mode}`} className={labelClass}>
            {f.platformLabel} *
          </label>
          <select
            id={`platform-${mode}`}
            name="platform"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className={inputClass}
          >
            {f.platformOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`storeUrl-${mode}`} className={labelClass}>
            {f.storeUrlLabel}
          </label>
          <input
            id={`storeUrl-${mode}`}
            name="storeUrl"
            type="url"
            placeholder={f.storeUrlPlaceholder}
            value={storeUrl}
            onChange={(e) => setStoreUrl(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {mode === "contact" && (
        <>
          <div>
            <label htmlFor="topic-contact" className={labelClass}>
              {f.topicLabel}
            </label>
            <select
              id="topic-contact"
              name="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className={inputClass}
            >
              {f.topicOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message-contact" className={labelClass}>
              {f.messageLabel} *
            </label>
            <textarea
              id="message-contact"
              name="message"
              rows={4}
              required
              placeholder={f.messagePlaceholder}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={inputClass}
            />
          </div>
        </>
      )}

      {state.status === "error" && (
        <div
          role="alert"
          className={cn(
            "flex items-start gap-2.5 rounded-[var(--radius-md)] border p-3.5 text-xs leading-relaxed",
            state.isConfigNotice
              ? isDark
                ? "border-amber-400/35 bg-amber-400/10 text-amber-200"
                : "border-amber-500/40 bg-[#fef6e7] text-[#7c4902]"
              : isDark
                ? "border-rose-400/40 bg-rose-400/10 text-rose-200"
                : "border-rose-500/40 bg-[#fdeceb] text-[#8f211c]"
          )}
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{state.message}</span>
        </div>
      )}

      {state.status === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-emerald-luminous/40 bg-emerald-soft p-3.5 text-xs font-medium text-emerald-brand"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{state.message}</span>
        </div>
      )}

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={state.status === "submitting"}
          className={cn(
            "inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] px-6 text-sm font-semibold transition-all disabled:opacity-60",
            isDark
              ? "bg-emerald-luminous text-[#061813] hover:bg-[#34d399]"
              : "bg-obsidian text-ink-dark hover:bg-[#1f2421]"
          )}
        >
          <span>
            {state.status === "submitting"
              ? f.submitting
              : mode === "contact"
                ? f.submitContact
                : f.submitWaitlist}
          </span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </button>
        <p className={cn("text-xs", isDark ? "text-ink-dark-muted" : "text-ink-muted")}>
          {f.privacyNote}
        </p>
      </div>
    </form>
  );
}
