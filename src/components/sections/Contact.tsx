"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Phone, Send, Loader2 } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { SITE_CONFIG, PROJECT_TYPES } from "@/lib/constants";

type FormState = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  message: "",
};

export default function Contact() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        setStatus("error");
        return;
      }

      setForm(emptyForm);
      router.push("/thank-you");
    } catch {
      setStatus("error");
    }
  };

  const contactLinks = [
    {
      label: "Email",
      href: `mailto:${SITE_CONFIG.email}`,
      icon: Mail,
      color: "hover:text-[#ff6a00]",
    },
    {
      label: "LinkedIn",
      href: SITE_CONFIG.linkedin,
      icon: LinkedInIcon,
      color: "hover:text-blue-400",
    },
    {
      label: "GitHub",
      href: SITE_CONFIG.github,
      icon: GitHubIcon,
      color: "hover:text-neutral-900",
    },
  ];

  return (
    <section id="contact" className="relative bg-section py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Contact"
          title="Let's Build Something Great"
          description="Have a project in mind? Send me a message and I'll get back to you within 24 hours."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <GlassCard hover={false}>
              <h3 className="text-lg font-semibold text-neutral-900">Get in Touch</h3>
              <p className="mt-2 text-sm text-neutral-600">{SITE_CONFIG.location}</p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 text-neutral-700 transition-colors hover:text-[#ff6a00]"
                >
                  <Mail className="h-5 w-5 text-[#ff6a00]" />
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-neutral-700 transition-colors hover:text-[#ff6a00]"
                >
                  <Phone className="h-5 w-5 text-[#ff6a00]" />
                  {SITE_CONFIG.phone}
                </a>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.label === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3 text-sm text-neutral-600 transition-all hover:border-orange-500/30 ${link.color}`}
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-3">
            <GlassCard hover={false}>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-neutral-700">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3 text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-orange-500/50"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-neutral-700">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3 text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-orange-500/50"
                      placeholder="you@email.com"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-neutral-700">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3 text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-orange-500/50"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-neutral-700">
                      Project Type
                    </label>
                    <select
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      className="w-full rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3 text-neutral-900 outline-none transition-colors focus:border-orange-500/50"
                    >
                      <option value="" className="bg-[#f1f1f1]">
                        Select a type
                      </option>
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-[#f1f1f1]">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-neutral-700">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full resize-none rounded-xl border border-black/10 bg-black/[0.03] px-4 py-3 text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-orange-500/50"
                    placeholder="Tell me about your project..."
                  />
                </div>

                {status === "error" && (
                  <p className="text-sm text-red-400">
                    Something went wrong. Please try again or email me directly.
                  </p>
                )}

                <Button type="submit" variant="primary" size="lg" disabled={status === "loading"}>
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Submit Inquiry
                    </>
                  )}
                </Button>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
