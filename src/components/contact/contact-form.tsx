"use client";

import { useState, type FormEvent } from "react";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    // TODO: Wire up to n8n webhook.
    // For now, simulate a submit so the design shows the success state.
    await new Promise((r) => setTimeout(r, 500));
    setStatus("done");
    (e.currentTarget as HTMLFormElement).reset();
  }

  return (
    <Section
      tone="paper"
      className="py-24 md:py-32 border-t border-rule/60"
      id="enquiry-form"
    >
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-start">
          <div className="reveal lg:col-span-5">
            <h2 className="display-lg text-ink text-balance">
              Send us a{" "}
              <span className="serif-italic text-sky-deep">message.</span>
            </h2>
            <p className="mt-6 text-[1.02rem] leading-relaxed text-ink-2 max-w-md">
              Our enquiry form asks for just the essentials: your name,
              phone, email, a brief note about what you are seeking, and a
              preferred contact time. It only takes a moment, and we
              respond promptly.
            </p>
          </div>

          <div className="reveal lg:col-span-7">
            {status === "done" ? (
              <div className="flex items-start gap-4 rounded-2xl border border-rule/70 bg-paper p-8">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-soft text-sky-deep">
                  <CheckCircle2
                    className="h-5 w-5"
                    strokeWidth={1.6}
                    aria-hidden
                  />
                </span>
                <div>
                  <h3 className="text-[1.2rem] font-medium text-ink leading-tight">
                    Thanks — your enquiry is on its way.
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">
                    We will get back to you within one business day. If it
                    is urgent, please give us a call.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-4 text-[0.9rem] font-medium text-sky-deep hover:text-ink transition-colors"
                  >
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-rule/70 bg-paper p-6 md:p-8"
              >
                <div className="grid gap-5 md:grid-cols-2">
                  <Field
                    id="name"
                    label="Your name"
                    autoComplete="name"
                    required
                  />
                  <Field
                    id="phone"
                    label="Phone"
                    type="tel"
                    autoComplete="tel"
                    required
                  />
                </div>
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <Field
                    id="email"
                    label="Email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                  <Field
                    id="contact-time"
                    label="Preferred contact time"
                    placeholder="e.g. weekday mornings"
                  />
                </div>
                <div className="mt-5">
                  <label
                    htmlFor="message"
                    className="block text-[0.85rem] font-medium text-ink"
                  >
                    What are you seeking?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="mt-2 w-full rounded-xl border border-rule/70 bg-paper px-4 py-3 text-[1rem] text-ink placeholder:text-ink-3 focus:border-sky-deep focus:outline-none focus:ring-2 focus:ring-sky-deep/20 transition-colors resize-y"
                    placeholder="A brief note is fine."
                  />
                </div>

                <p className="mt-6 text-[0.85rem] leading-relaxed text-ink-3">
                  By sending an enquiry you agree we may contact you to
                  arrange an appointment.
                </p>

                <div className="mt-6 flex items-center gap-4">
                  <Button
                    variant="primary"
                    size="lg"
                    showArrow
                    type="submit"
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? "Sending…" : "Send enquiry"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
  autoComplete,
  required,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[0.85rem] font-medium text-ink">
        {label}
        {required && <span aria-hidden className="text-dawn"> *</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full rounded-xl border border-rule/70 bg-paper px-4 py-3 text-[1rem] text-ink placeholder:text-ink-3 focus:border-sky-deep focus:outline-none focus:ring-2 focus:ring-sky-deep/20 transition-colors"
      />
    </div>
  );
}
