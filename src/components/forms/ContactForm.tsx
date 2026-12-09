"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { siteConfig } from "@/lib/site";

const interests = [
  "General enquiry",
  "Infrastructure & Construction",
  "Engineering & Energy",
  "Technology & IT",
  "Education",
  "Retail & Fashion",
  "Real Estate & Commercial",
  "Careers",
];

const inputClass =
  "w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-ivory placeholder:text-muted/50 transition-colors focus:border-gold/60";

const labelClass =
  "mb-2 block text-[0.6rem] uppercase tracking-[0.18em] text-muted";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const phone = String(form.get("phone") ?? "");
    const interest = String(form.get("interest") ?? "General enquiry");
    const message = String(form.get("message") ?? "");

    const subject = `Website enquiry — ${interest}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      `Interest: ${interest}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="glass flex h-full flex-col justify-center rounded-2xl p-8 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gold/[0.08] text-gold">
          <Icon name="check" size={24} />
        </span>
        <h2 className="mt-6 font-serif text-3xl text-ivory">
          Thank you for reaching out.
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
          We have prepared an email in your mail application. If it did not
          open, please write to us directly at{" "}
          <a
            className="text-gold transition-colors hover:text-gold-light"
            href={`mailto:${siteConfig.email}`}
          >
            {siteConfig.email}
          </a>
          .
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button onClick={() => setSent(false)} variant="outline">
            Send another message
          </Button>
          <Button href="/businesses" variant="ghost" withArrow>
            Explore businesses
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="glass rounded-2xl p-6 sm:p-8"
      onSubmit={handleSubmit}
    >
      <div>
        <p className="eyebrow">Send a message</p>
        <h2 className="mt-4 font-serif text-3xl text-ivory">
          How can we help?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Tell us a little about your enquiry and we will route it to the right
          team.
        </p>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            Full name *
          </label>
          <input
            autoComplete="name"
            className={inputClass}
            id="name"
            name="name"
            placeholder="Your name"
            required
            type="text"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="email">
            Email address *
          </label>
          <input
            autoComplete="email"
            className={inputClass}
            id="email"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">
            Phone number
          </label>
          <input
            autoComplete="tel"
            className={inputClass}
            id="phone"
            name="phone"
            placeholder="+91"
            type="tel"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="interest">
            Area of interest
          </label>
          <div className="relative">
            <select
              className={`${inputClass} appearance-none pr-10`}
              defaultValue={interests[0]}
              id="interest"
              name="interest"
            >
              {interests.map((interest) => (
                <option key={interest} value={interest}>
                  {interest}
                </option>
              ))}
            </select>
            <Icon
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
              name="chevronDown"
              size={15}
            />
          </div>
        </div>
      </div>

      <div className="mt-5">
        <label className={labelClass} htmlFor="message">
          Your message *
        </label>
        <textarea
          className={`${inputClass} min-h-32 resize-y`}
          id="message"
          name="message"
          placeholder="Tell us about your enquiry..."
          required
          rows={5}
        />
      </div>

      <label className="mt-5 flex items-start gap-3 text-xs leading-relaxed text-muted">
        <input
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-line bg-ink accent-gold"
          name="consent"
          required
          type="checkbox"
        />
        <span>
          I agree that Mizaan Group may use my details to respond to this
          enquiry, in line with the{" "}
          <a
            className="text-gold transition-colors hover:text-gold-light"
            href="/privacy"
          >
            privacy policy
          </a>
          .
        </span>
      </label>

      <div className="mt-7">
        <Button className="w-full sm:w-auto" size="lg" type="submit" withArrow>
          Send message
        </Button>
        <p className="mt-3 text-[0.62rem] leading-relaxed text-muted/70">
          This form opens your email application with the message prepared.
        </p>
      </div>
    </form>
  );
}
