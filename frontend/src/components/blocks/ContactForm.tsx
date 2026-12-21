"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://127.0.0.1:8000/api";

interface InfoItem {
  label: string;
  value: string;
  href?: string;
}

export default function ContactForm({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const eyebrow = (data.eyebrow as string) || "GET IN TOUCH";
  const heading = (data.heading as string) || "Talk to our team";
  const description =
    (data.description as string) ||
    "Share your goals and we'll get back to you within one business day.";
  const submitLabel = (data.submit_label as string) || "Send Message";
  const sourcePage = (data.source_page as string) || "/contact";
  const infoItems = (data.info_items as InfoItem[]) || [];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/cms/leads/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          source_page: sourcePage,
          message,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(
          body?.detail || "Could not submit your inquiry. Please check the fields and try again."
        );
      }
      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="py-16 sm:py-20 bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand">
              {eyebrow}
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl text-ink leading-tight">
              {heading}
            </h2>
            <p className="text-base text-muted leading-relaxed">{description}</p>
          </div>

          {infoItems.length > 0 && (
            <div className="space-y-3 pt-2">
              {infoItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-2xl bg-white p-4 border border-black/5"
                >
                  <span className="h-9 w-9 rounded-full bg-sky-glow text-dark-pill flex items-center justify-center shrink-0">
                    {item.label.toLowerCase().includes("whatsapp") ? (
                      <MessageCircle className="w-4 h-4" />
                    ) : (
                      <Mail className="w-4 h-4" />
                    )}
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-muted">{item.label}</div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm font-semibold text-ink hover:text-brand transition"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-sm font-semibold text-ink">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-8 border border-black/5 shadow-sm">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp/15 text-whatsapp">
                <CheckCircle2 className="w-6 h-6" />
              </span>
              <h3 className="font-editorial text-3xl text-ink">Thank you!</h3>
              <p className="text-sm text-muted max-w-md mx-auto">
                We&apos;ve received your message. Someone from the Qklly Connect team
                will reach out shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 inline-flex items-center px-5 py-2.5 rounded-full bg-dark-pill text-white text-xs font-semibold hover:opacity-90 transition"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-ink">Full Name *</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Nair"
                    className="w-full rounded-xl border border-black/10 bg-surface/50 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-dark-pill transition"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-ink">Work Email *</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="priya@company.com"
                    className="w-full rounded-xl border border-black/10 bg-surface/50 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-dark-pill transition"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-ink">WhatsApp / Phone</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-black/10 bg-surface/50 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-dark-pill transition"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-ink">Company</span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Retail"
                    className="w-full rounded-xl border border-black/10 bg-surface/50 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-dark-pill transition"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-ink">How can we help? *</span>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your WhatsApp use case, monthly volume, or integration needs..."
                  className="w-full rounded-xl border border-black/10 bg-surface/50 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-dark-pill transition resize-y"
                />
              </label>

              {error && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3 rounded-full bg-dark-pill text-white text-sm font-semibold hover:opacity-90 disabled:opacity-60 transition"
              >
                <Send className="w-4 h-4" />
                {submitting ? "Sending..." : submitLabel}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

