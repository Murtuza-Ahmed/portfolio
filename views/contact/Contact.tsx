"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Send, ArrowUpRight, AlertCircle } from "lucide-react";
import { ForgeReveal } from "@/components/forge";

const FALLBACK_EMAIL = "murtuza.programmer@gmail.com";
const FALLBACK_SOCIALS = {
  github: "https://github.com/Murtuza-Ahmed",
  linkedin: "https://www.linkedin.com/in/murtuza-ahmed-36012628b/",
  twitter: "https://x.com/MurtuzaAhm87472",
};

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const LABEL_CLASS =
  "font-mono text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-forge-mute";
const ERROR_TEXT_CLASS = "flex items-center gap-1 text-sm text-red-400";

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactEmail, setContactEmail] = useState(FALLBACK_EMAIL);
  const [socials, setSocials] = useState(FALLBACK_SOCIALS);
  const { toast } = useToast();

  // Pull the public contact email + social links from site settings so the
  // admin can change them without a code deploy. Falls back to hardcoded
  // values when settings are missing.
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch("/api/public/settings");
        const data = await res.json();
        const s = data?.data;
        if (!s) return;
        if (typeof s.contactEmail === "string" && s.contactEmail.trim()) {
          setContactEmail(s.contactEmail.trim());
        }
        if (s.socialLinks && typeof s.socialLinks === "object") {
          setSocials({
            github: s.socialLinks.github?.trim() || FALLBACK_SOCIALS.github,
            linkedin:
              s.socialLinks.linkedin?.trim() || FALLBACK_SOCIALS.linkedin,
            twitter: s.socialLinks.twitter?.trim() || FALLBACK_SOCIALS.twitter,
          });
        }
      } catch (error) {
        console.error("Failed to fetch site settings:", error);
      }
    };

    fetchSettings();
  }, []);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors in the form before submitting.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: "Message Sent!",
          description:
            "Thank you for your message. I'll get back to you within 24 hours.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error("Failed to send message");
      }
    } catch {
      toast({
        title: "Error",
        description:
          "Failed to send message. Please try again or contact me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { name: "GitHub", href: socials.github },
    { name: "LinkedIn", href: socials.linkedin },
    { name: "Twitter", href: socials.twitter },
  ];

  const faqs = [
    {
      q: "What do you build?",
      a: "Online stores for small brands — storefront, backend with auth and admin, end to end. I worked as a MERN Stack Developer at Suffah Tech (2023–2025) building an institute management system, and I am building my own clothing store the same way now.",
    },
    {
      q: "How fast do you reply?",
      a: "Within 24 hours, usually sooner. I am based in Karachi, Pakistan (PKT, UTC+5) and comfortable working async across time zones.",
    },
    {
      q: "How do we start?",
      a: "Send a message with what you are selling and what you need. We agree the scope and price in writing before starting, then I build in phases you can check along the way.",
    },
  ];

  return (
    <div>
      {/* Header — mono label + one big sentence, left-aligned */}
      <section className="relative overflow-hidden">
        <div className="forge-hero-glow" aria-hidden="true" />
        <div className="forge-section pb-10 md:pb-14">
          <ForgeReveal>
            <p className="font-mono text-sm font-semibold text-forge-mute">
              Contact{" "}
              <span aria-hidden="true" className="text-forge-amber">
                {"/>"}
              </span>
            </p>
            <h1 className="forge-h1 mt-6 max-w-3xl">
              Tell me about your store.
            </h1>
            <p className="forge-lead mt-6 max-w-2xl">
              I build online stores for small brands — storefront, backend
              and admin, end to end. Tell me what you are selling and where
              you are stuck. Open to freelance projects.
            </p>
          </ForgeReveal>
        </div>
      </section>

      {/* Form + info */}
      <div className="mx-auto w-full max-w-6xl px-4 pb-20 md:px-6 md:pb-28">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          {/* Contact form — de-carded, functionality unchanged */}
          <ForgeReveal delay={100}>
            <h2 className="font-mono text-sm font-semibold text-forge-mute">
              Send a message{" "}
              <span aria-hidden="true" className="text-forge-amber">
                {"/>"}
              </span>
            </h2>
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className={LABEL_CLASS}>
                    Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    className={`forge-field ${errors.name ? "border-red-400" : ""}`}
                  />
                  {errors.name && (
                    <p className={ERROR_TEXT_CLASS}>
                      <AlertCircle className="h-4 w-4" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className={LABEL_CLASS}>
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    className={`forge-field ${errors.email ? "border-red-400" : ""}`}
                  />
                  {errors.email && (
                    <p className={ERROR_TEXT_CLASS}>
                      <AlertCircle className="h-4 w-4" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className={LABEL_CLASS}>
                  Subject *
                </label>
                <input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="What's this about?"
                  className={`forge-field ${errors.subject ? "border-red-400" : ""}`}
                />
                {errors.subject && (
                  <p className={ERROR_TEXT_CLASS}>
                    <AlertCircle className="h-4 w-4" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className={LABEL_CLASS}>
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your store — what you sell, and what you need built."
                  rows={6}
                  className={`forge-field min-h-[140px] ${errors.message ? "border-red-400" : ""}`}
                />
                {errors.message && (
                  <p className={ERROR_TEXT_CLASS}>
                    <AlertCircle className="h-4 w-4" />
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="forge-btn-primary group w-full sm:w-auto"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-b-2 border-[#140e04]" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                    Send message
                  </>
                )}
              </button>
            </form>
          </ForgeReveal>

          {/* Info — mono rows, no cards */}
          <ForgeReveal delay={200}>
            <h2 className="font-mono text-sm font-semibold text-forge-mute">
              Direct{" "}
              <span aria-hidden="true" className="text-forge-amber">
                {"/>"}
              </span>
            </h2>

            <div className="mt-8">
              <div className="border-t border-forge-line py-5">
                <p className={LABEL_CLASS}>Email</p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="group mt-2 inline-flex max-w-full items-baseline gap-1.5 font-display text-xl font-bold tracking-tight text-foreground transition-colors hover:text-forge-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber sm:text-2xl"
                  aria-label={`Email me at ${contactEmail}`}
                >
                  <span className="break-all underline decoration-forge-amber/50 decoration-2 underline-offset-6 group-hover:decoration-forge-amber">
                    {contactEmail}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 self-center text-forge-amber transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                  />
                </a>
              </div>

              <div className="border-t border-forge-line py-5">
                <p className={LABEL_CLASS}>Location</p>
                <p className="mt-2 font-display text-xl font-bold tracking-tight text-foreground">
                  Karachi, Pakistan
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Working worldwide, async across time zones.
                </p>
              </div>

              <div className="border-t border-forge-line py-5">
                <p className={LABEL_CLASS}>Response time</p>
                <p className="mt-2 font-display text-xl font-bold tracking-tight text-foreground">
                  Within 24 hours
                </p>
              </div>

              <div className="border-t border-b border-forge-line py-5">
                <p className={LABEL_CLASS}>Elsewhere</p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-baseline gap-1 font-mono text-sm font-semibold text-foreground transition-colors hover:text-forge-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forge-amber"
                      aria-label={`${social.name} (opens in a new tab)`}
                    >
                      {social.name}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 self-center text-forge-amber transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </ForgeReveal>
        </div>
      </div>

      {/* FAQ — honest questions, mono rows */}
      <section className="border-t border-forge-line">
        <div className="forge-section">
          <ForgeReveal>
            <p className="font-mono text-sm font-semibold text-forge-mute">
              FAQ{" "}
              <span aria-hidden="true" className="text-forge-amber">
                {"/>"}
              </span>
            </p>
            <h2 className="forge-h2 mt-6">Before you write.</h2>
          </ForgeReveal>

          <div className="mt-12 max-w-4xl">
            {faqs.map((faq, index) => (
              <ForgeReveal key={faq.q} delay={index * 100}>
                <div className="grid gap-2 border-t border-forge-line py-7 last:border-b sm:grid-cols-[3rem_1fr] sm:gap-6">
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm font-semibold text-forge-amber"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                      {faq.q}
                    </h3>
                    <p className="mt-2 leading-7 text-muted-foreground">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </ForgeReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
