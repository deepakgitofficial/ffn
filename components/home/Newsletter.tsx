"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail } from "lucide-react";
import { z } from "zod";

const NewsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  consent: z.literal(true, {
    message: "Please confirm your consent to receive educational emails.",
  }),
});

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    const parsed = NewsletterSchema.safeParse({ email, consent });
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message;
      setError(firstIssue || "Please verify your email and consent.");
      return;
    }

    setSubmitted(true);
    setEmail("");
    setConsent(false);
  }

  return (
    <section className="pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] border border-[#E5EAF2] bg-white p-8 shadow-[0_8px_30px_rgba(16,24,40,0.04)] sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F7FC] px-3 py-1 text-xs font-semibold text-[#001d3d]">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Educational Digest
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#001d3d] sm:text-3xl">
                Stay Informed on Financial Basics
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#667085] sm:text-base">
                Receive occasional educational guides on banking, credit
                awareness, and comparison updates. We never ask for your PAN,
                Aadhaar, income, or bank details.
              </p>
            </div>

            <div className="lg:col-span-6">
              {submitted ? (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">
                      Subscription preference recorded (demo mode)
                    </p>
                    <p className="mt-1 text-xs text-emerald-800">
                      Thank you! Only your email address and explicit consent
                      are collected—you can unsubscribe anytime.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-3 text-xs font-semibold text-[#001d3d] underline"
                    >
                      Subscribe another email
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#E5EAF2] bg-[#F5F7FB] px-4 py-3 text-sm text-[#001d3d] placeholder:text-[#98A2B3] focus:border-[#023e8a] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-xl bg-[#023e8a] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#001d3d]"
                    >
                      Subscribe
                    </button>
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#667085]">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-[#D0D5DD] text-[#023e8a] focus:ring-[#023e8a]"
                    />
                    <span>
                      I consent to receive educational newsletters and agree to
                      the{" "}
                      <Link
                        href="/privacy-policy"
                        className="font-medium text-[#023e8a] underline"
                      >
                        Privacy Policy
                      </Link>
                      . You may withdraw consent anytime.
                    </span>
                  </label>

                  {error ? (
                    <p role="alert" className="text-xs font-medium text-rose-600">
                      {error}
                    </p>
                  ) : null}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
