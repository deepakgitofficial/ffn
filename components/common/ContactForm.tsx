"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";
import { z } from "zod";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please provide a brief subject."),
  message: z.string().trim().min(10, "Message must be at least 10 characters."),
  consent: z.literal(true, {
    message: "Please confirm your consent so we can respond to your inquiry.",
  }),
});

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    const parsed = ContactSchema.safeParse({
      name,
      email,
      subject,
      message,
      consent,
    });

    if (!parsed.success) {
      setError(
        parsed.error.issues[0]?.message || "Please complete all required fields."
      );
      return;
    }

    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setConsent(false);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-sm text-emerald-950"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-base font-bold">Inquiry Recorded (Demo Mode)</h2>
            <p className="mt-1 leading-relaxed text-emerald-800">
              Thank you for contacting us. Please note that we cannot view or
              process individual loan, card, or bank applications. For account
              status, please contact the respective financial institution
              directly.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 rounded-xl bg-[#023e8a] px-4 py-2 text-xs font-semibold text-white hover:bg-[#001d3d]"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-[#001d3d]"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-xl border border-[#E5EAF2] bg-[#F5F7FB] px-3.5 py-2.5 text-sm text-[#001d3d] focus:border-[#023e8a] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-[#001d3d]"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-[#E5EAF2] bg-[#F5F7FB] px-3.5 py-2.5 text-sm text-[#001d3d] focus:border-[#023e8a] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-semibold text-[#001d3d]"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Content feedback, partnership inquiry, or privacy request"
          className="mt-1.5 w-full rounded-xl border border-[#E5EAF2] bg-[#F5F7FB] px-3.5 py-2.5 text-sm text-[#001d3d] focus:border-[#023e8a] focus:bg-white focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-[#001d3d]"
        >
          Message (do not include PAN, Aadhaar, OTPs, or bank account numbers)
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
          className="mt-1.5 w-full rounded-xl border border-[#E5EAF2] bg-[#F5F7FB] px-3.5 py-2.5 text-sm text-[#001d3d] focus:border-[#023e8a] focus:bg-white focus:outline-none"
        />
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#667085]">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#D0D5DD] text-[#023e8a]"
        />
        <span>
          I consent to {`FinCompass India`} processing this contact inquiry in
          accordance with the{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-[#023e8a] underline"
          >
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {error ? (
        <p role="alert" className="text-xs font-medium text-rose-600">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-xl bg-[#023e8a] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#001d3d]"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>Send Message</span>
      </button>
    </form>
  );
}
