"use client";

import { useState } from "react";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/content/contact";

/**
 * Contact form.
 *
 * Posts to whatever endpoint `NEXT_PUBLIC_CONTACT_ENDPOINT` names. Until that
 * is set the form does not pretend to work — it renders a direct mail link
 * instead. A form that silently swallows submissions is worse than no form,
 * and on a lead-gen site it is the most expensive bug you can ship.
 *
 * Body stays `text/plain` so the request is "simple" (no preflight) and mobile
 * browsers don't strip the content type (that broke phone submissions on
 * indiestagers.com). The request is CORS mode, not no-cors: the receiver must
 * answer with Access-Control-Allow-Origin (Apps Script web apps do) and a 2xx,
 * otherwise the visitor sees the error and keeps what they typed.
 */

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
const MAILTO = CONTACT_EMAIL;

const INTERESTS = [
  "AI receptionist",
  "Google ads and Business Profile",
  "Text-back and follow-up",
  "A website",
  "Office paperwork",
  "Not sure yet",
];

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  // No endpoint and no verified address: nothing to send to. Say so plainly
  // (no button that goes nowhere); the form never POSTs.
  if (!ENDPOINT && !MAILTO) {
    return (
      <div className="rounded-xl border border-ink-800 bg-ink-900 p-8">
        <p className="eyebrow mb-3">Book a call</p>
        <p className="text-lg text-ink-200">
          Online booking opens here soon. Tell us your trade, your town and what
          keeps slipping, and we&apos;ll set up 15 minutes.
        </p>
      </div>
    );
  }

  if (!ENDPOINT) {
    return (
      <div className="rounded-xl border border-ink-800 bg-ink-900 p-8">
        <p className="eyebrow mb-3">Write to us</p>
        <p className="text-ink-300">
          Tell us your trade, your town, and what keeps slipping. The button
          opens your email app with our address filled in; a person reads it
          and replies to set up the call.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${MAILTO}?subject=${encodeURIComponent("15-minute call")}`}
            className="pill pill-solid"
          >
            Email {MAILTO}
          </a>
          {CONTACT_PHONE ? (
            <a href={`tel:${CONTACT_PHONE.replace(/[^+\d]/g, "")}`} className="pill pill-ghost">
              Call {CONTACT_PHONE}
            </a>
          ) : null}
        </div>
      </div>
    );
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        // Deliberately text/plain — see the note at the top of this file.
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`receiver answered ${res.status}`);
      setStatus("sent");
      form.reset();
    } catch (err) {
      console.warn("[contact] submit failed", err);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-xl border border-ink-700 bg-ink-900/60 p-8">
        <p className="font-display text-2xl font-bold text-ink-100">Got it.</p>
        <p className="mt-3 text-ink-300">
          We&apos;ll come back to you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <Field label="Name" name="name" required />
      <Field label="Email" name="email" type="email" required />

      <label className="block">
        <span className="eyebrow mb-2 block">What do you need</span>
        <select
          name="interest"
          required
          defaultValue=""
          className="w-full rounded-lg border border-ink-700 bg-ink-900 px-4 py-3 text-ink-100 focus:border-ink-300 focus:outline-none"
        >
          <option value="" disabled>
            Pick one
          </option>
          {INTERESTS.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="eyebrow mb-2 block">Anything else</span>
        <textarea
          name="details"
          rows={4}
          className="w-full resize-y rounded-lg border border-ink-700 bg-ink-900 px-4 py-3 text-ink-100 placeholder:text-ink-500 focus:border-ink-300 focus:outline-none"
          placeholder="Where does the time actually go right now?"
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="pill pill-solid disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send it"}
      </button>

      {status === "error" ? (
        <p role="alert" className="text-sm text-ink-100">
          {MAILTO ? (
            <>
              That didn&apos;t send. Email{" "}
              <a className="underline" href={`mailto:${MAILTO}`}>
                {MAILTO}
              </a>{" "}
              instead and we&apos;ll pick it up.
            </>
          ) : (
            "That didn't send. Please try again in a minute."
          )}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-lg border border-ink-700 bg-ink-900 px-4 py-3 text-ink-100 focus:border-ink-300 focus:outline-none"
      />
    </label>
  );
}
