"use client";

import { useState } from "react";
import type { Dictionary } from "@/content/dictionaries";
import { ArrowUpRight, Check } from "./icons";

type FormState = {
  name: string;
  email: string;
  phone: string;
  type: string;
  budget: string;
  area: string;
  style: string;
  message: string;
  privacy: boolean;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  phone: "",
  type: "",
  budget: "",
  area: "",
  style: "",
  message: "",
  privacy: false,
};

const inputClass =
  "mt-2 w-full border-b border-line bg-transparent py-2.5 text-[15px] text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-ink";

function Chevron() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className="pointer-events-none absolute bottom-3.5 right-0 text-ink/40"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ContactForm({ dict }: { dict: Dictionary }) {
  const t = dict.contact.form;
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  }

  function validate() {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = t.required;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = t.invalidEmail;
    if (!form.type) next.type = t.required;
    if (form.message.trim().length < 10) next.message = t.required;
    if (!form.privacy) next.privacy = t.privacyRequired;
    return next;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    const firstError = Object.keys(next)[0];
    if (firstError) {
      document.getElementById(`field-${firstError}`)?.focus();
      return;
    }
    setSent(true);
  }

  if (sent) {
    return (
      <div className="p-1 md:p-2">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-olive/15 text-olive">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-6 font-display text-[clamp(26px,3vw,36px)] leading-tight">
          {t.successTitle}
        </h3>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink/70">
          {t.successText.replace("{name}", form.name.trim().split(" ")[0] ?? "")}
        </p>
        <p className="mt-5 inline-block border border-clay/30 px-3 py-1.5 text-[9.5px] uppercase tracking-[0.14em] text-clay">
          {t.successDemo}
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setForm(emptyForm);
          }}
          className="mt-8 block text-[10px] uppercase tracking-[0.16em] underline underline-offset-4"
        >
          {t.reset}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="field-name" className="eyebrow block">
          {t.name} *
        </label>
        <input
          id="field-name"
          name="name"
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={(event) => update("name", event.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "error-name" : undefined}
          className={`${inputClass} ${errors.name ? "border-clay" : ""}`}
        />
        {errors.name && (
          <p id="error-name" className="mt-1.5 text-[11px] text-clay">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="field-email" className="eyebrow block">
          {t.email} *
        </label>
        <input
          id="field-email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "error-email" : undefined}
          className={`${inputClass} ${errors.email ? "border-clay" : ""}`}
        />
        {errors.email && (
          <p id="error-email" className="mt-1.5 text-[11px] text-clay">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="field-phone" className="eyebrow block">
          {t.phone} <span className="normal-case tracking-normal text-ink/35">({t.optional})</span>
        </label>
        <input
          id="field-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={(event) => update("phone", event.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="field-type" className="eyebrow block">
          {t.type} *
        </label>
        <div className="relative">
          <select
            id="field-type"
            name="type"
            value={form.type}
            onChange={(event) => update("type", event.target.value)}
            aria-invalid={Boolean(errors.type)}
            aria-describedby={errors.type ? "error-type" : undefined}
            className={`${inputClass} appearance-none pr-8 ${errors.type ? "border-clay" : ""} ${
              form.type ? "" : "text-ink/35"
            }`}
          >
            <option value="" disabled>
              —
            </option>
            {t.projectTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <Chevron />
        </div>
        {errors.type && (
          <p id="error-type" className="mt-1.5 text-[11px] text-clay">
            {errors.type}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="field-budget" className="eyebrow block">
          {t.budget}
        </label>
        <div className="relative">
          <select
            id="field-budget"
            name="budget"
            value={form.budget}
            onChange={(event) => update("budget", event.target.value)}
            className={`${inputClass} appearance-none pr-8 ${form.budget ? "" : "text-ink/35"}`}
          >
            <option value="">—</option>
            {t.budgets.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <Chevron />
        </div>
      </div>

      <div>
        <label htmlFor="field-area" className="eyebrow block">
          {t.area}
        </label>
        <input
          id="field-area"
          name="area"
          type="number"
          inputMode="numeric"
          min={1}
          value={form.area}
          onChange={(event) => update("area", event.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="field-style" className="eyebrow block">
          {t.style}
        </label>
        <div className="relative">
          <select
            id="field-style"
            name="style"
            value={form.style}
            onChange={(event) => update("style", event.target.value)}
            className={`${inputClass} appearance-none pr-8 ${form.style ? "" : "text-ink/35"}`}
          >
            <option value="">—</option>
            {Object.entries(dict.styles).map(([key, label]) => (
              <option key={key} value={label}>
                {label}
              </option>
            ))}
          </select>
          <Chevron />
        </div>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="field-message" className="eyebrow block">
          {t.message} *
        </label>
        <textarea
          id="field-message"
          name="message"
          rows={4}
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder={t.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "error-message" : undefined}
          className={`${inputClass} resize-none ${errors.message ? "border-clay" : ""}`}
        />
        {errors.message && (
          <p id="error-message" className="mt-1.5 text-[11px] text-clay">
            {errors.message}
          </p>
        )}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="field-privacy" className="flex cursor-pointer items-start gap-3 text-[12px] leading-relaxed text-ink/65">
          <input
            id="field-privacy"
            name="privacy"
            type="checkbox"
            checked={form.privacy}
            onChange={(event) => update("privacy", event.target.checked)}
            aria-invalid={Boolean(errors.privacy)}
            aria-describedby={errors.privacy ? "error-privacy" : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#a9552f]"
          />
          <span>{t.privacy}</span>
        </label>
        {errors.privacy && (
          <p id="error-privacy" className="mt-1.5 text-[11px] text-clay">
            {errors.privacy}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-between gap-8 bg-ink px-6 py-4 text-[10px] uppercase tracking-[0.18em] text-bone transition-colors hover:bg-clay"
        >
          {t.submit}
          <ArrowUpRight />
        </button>
        <p className="flex items-center gap-2 text-[9.5px] uppercase tracking-[0.12em] text-ink/35">
          <span className="inline-block h-3.5 w-3.5 border border-ink/25" aria-hidden="true" />
          {t.turnstile}
        </p>
      </div>

      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
    </form>
  );
}
