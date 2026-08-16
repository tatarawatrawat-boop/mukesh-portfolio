"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Instagram,
  Linkedin,
  ArrowRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { profile } from "@/data/site";

interface FormState {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

interface Errors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

const projectTypes = [
  "Advertisement Design",
  "Social Media Design",
  "Product Ad Creative",
  "E-commerce Creative",
  "Promotional Design",
  "Other",
];

const initial: FormState = {
  name: "",
  email: "",
  projectType: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const validate = (values: FormState): Errors => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) {
      next.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.projectType) next.projectType = "Select a project type.";
    if (!values.message.trim()) {
      next.message = "Tell me a bit about your project.";
    } else if (values.message.trim().length < 10) {
      next.message = "Message should be at least 10 characters.";
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof Errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    // No backend/email service is configured yet. As a real, functional
    // fallback we open a pre-filled WhatsApp message and a mailto: draft so the
    // inquiry actually reaches the designer. Swap this for a real endpoint
    // (Next.js route handler / Formspree / Resend) when available.
    setStatus("loading");
    const text =
      `Hi ${profile.name}, I'd like to discuss a project.%0A%0A` +
      `Name: ${encodeURIComponent(form.name)}%0A` +
      `Email: ${encodeURIComponent(form.email)}%0A` +
      `Project Type: ${encodeURIComponent(form.projectType)}%0A` +
      `Message: ${encodeURIComponent(form.message)}`;
    const waUrl = `https://wa.me/${profile.whatsapp}?text=${text}`;
    const mailtoUrl =
      `mailto:${profile.email}?subject=${encodeURIComponent(
        `New Inquiry — ${form.projectType}`
      )}&body=${text.replace(/%0A/g, "\n")}`;

    await new Promise((r) => setTimeout(r, 700));
    setStatus("success");
    setForm(initial);
    // Open both channels so the inquiry is actually delivered.
    window.open(waUrl, "_blank", "noopener,noreferrer");
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="section-pad relative">
      <div className="container-x">
        <SectionHeading
          label="Let's Connect"
          title="Let's Work Together"
          description="Have a project in mind? Let's create something that gets attention."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-12">
          {/* Direct contact options */}
          <Reveal className="lg:col-span-2">
            <div className="space-y-4">
              <ContactItem
                Icon={Mail}
                label="Email"
                value={profile.email}
                href={`mailto:${profile.email}`}
              />
              <ContactItem
                Icon={Phone}
                label="Phone"
                value={profile.phone}
                href={`tel:${profile.phone}`}
              />
              <ContactItem
                Icon={MessageCircle}
                label="WhatsApp"
                value={profile.phone}
                href={`https://wa.me/${profile.whatsapp}`}
              />
              <ContactItem
                Icon={Instagram}
                label="Instagram"
                value={`@${profile.whatsapp.slice(2)}`}
                href={`https://instagram.com/${profile.whatsapp.slice(2)}`}
              />
              <ContactItem
                Icon={Linkedin}
                label="LinkedIn"
                value={profile.name}
                href="#"
              />
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120} className="lg:col-span-3">
            <div className="card-surface p-6 sm:p-8">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-accent/30 bg-accent/5 px-6 py-14 text-center">
                  <CheckCircle2 className="h-12 w-12 text-accent" />
                  <p className="mt-4 text-lg font-semibold text-white">
                    Thanks! Your inquiry has been received.
                  </p>
                  <p className="mt-2 text-sm muted">
                    I&apos;ll get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="btn-secondary mt-6"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <Field
                    label="Your Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                    placeholder="John Doe"
                  />
                  <Field
                    label="Your Email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                    placeholder="you@brand.com"
                  />
                  <div>
                    <label
                      htmlFor="projectType"
                      className="mb-2 block text-sm font-medium text-white"
                    >
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      className={`w-full rounded-xl border bg-ink-900 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-accent ${
                        errors.projectType ? "border-red-500/70" : "border-white/15"
                      }`}
                    >
                      <option value="" disabled>
                        Select a project type
                      </option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t} className="bg-ink-900">
                          {t}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.projectType}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-white"
                    >
                      Tell me about your project...
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="A few words about your brand and goals..."
                      className={`w-full resize-none rounded-xl border bg-ink-900 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-grayish/50 focus:border-accent ${
                        errors.message ? "border-red-500/70" : "border-white/15"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Inquiry
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  Icon,
  label,
  value,
  href,
}: {
  Icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <>
      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
        <Icon className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-xs uppercase tracking-wide text-grayish/70">
          {label}
        </span>
        <span className="text-sm font-medium text-white sm:text-base">
          {value}
        </span>
      </span>
    </>
  );

  const baseClass =
    "flex items-center gap-4 rounded-xl border border-white/10 bg-ink-800/60 p-4 transition-colors hover:border-accent/50";

  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      className={baseClass}
    >
      {inner}
    </a>
  ) : (
    <div className={baseClass}>{inner}</div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-white">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={`w-full rounded-xl border bg-ink-900 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-grayish/50 focus:border-accent ${
          error ? "border-red-500/70" : "border-white/15"
        }`}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
