"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { X, Send, Loader2, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import { PROJECT_TYPES } from "@/lib/constants";
import { cn } from "@/lib/utils";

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

const SESSION_KEY = "codabhi-lead-popup-seen";

type LeadPopupContextValue = {
  openLeadPopup: () => void;
  closeLeadPopup: () => void;
};

const LeadPopupContext = createContext<LeadPopupContextValue | null>(null);

export function useLeadPopup() {
  const ctx = useContext(LeadPopupContext);
  if (!ctx) {
    throw new Error("useLeadPopup must be used inside LeadPopupProvider");
  }
  return ctx;
}

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#0a0a0f] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-500/50";

export function LeadPopupProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAdmin = pathname?.startsWith("/admin");
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const openLeadPopup = useCallback(() => {
    if (isAdmin) return;
    setStatus("idle");
    setOpen(true);
  }, [isAdmin]);

  const closeLeadPopup = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (isAdmin) {
      setOpen(false);
      return;
    }

    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;

    const timer = window.setTimeout(() => {
      setOpen(true);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [isAdmin]);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLeadPopup();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closeLeadPopup]);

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
      setOpen(false);
      router.push("/thank-you");
    } catch {
      setStatus("error");
    }
  };

  return (
    <LeadPopupContext.Provider value={{ openLeadPopup, closeLeadPopup }}>
      {children}

      {!isAdmin && !open && (
        <button
          type="button"
          onClick={openLeadPopup}
          className={cn(
            "fixed bottom-6 left-4 z-[70] inline-flex items-center gap-2 rounded-full px-4 py-3",
            "border border-cyan-400/30 bg-[#12121a] text-sm font-semibold text-white shadow-lg shadow-cyan-500/20",
            "transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:left-6"
          )}
          aria-label="Open project inquiry form"
        >
          <Sparkles className="h-4 w-4 text-cyan-400" />
          Get a Quote
        </button>
      )}

      {!isAdmin && open && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6">
          <button
            type="button"
            aria-label="Close popup backdrop"
            className="absolute inset-0 bg-black/70 transition-opacity"
            onClick={closeLeadPopup}
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={cn(
              "relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden",
              "rounded-t-3xl border border-white/10 bg-[#0e0e16] shadow-2xl shadow-cyan-500/10",
              "sm:rounded-3xl",
              "animate-[lead-pop_0.35s_ease-out]"
            )}
          >
            <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-violet-500 to-cyan-400" />

            <div className="flex items-start justify-between gap-4 px-5 pt-5 sm:px-7 sm:pt-6">
              <div>
                <p className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                  <Sparkles className="h-3 w-3" />
                  Free project consult
                </p>
                <h2
                  id={titleId}
                  className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-[1.65rem]"
                >
                  Tell me what you want built
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Share a few details — I&apos;ll reply by email within 24 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={closeLeadPopup}
                className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close form"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-5 space-y-3.5 overflow-y-auto px-5 pb-6 sm:px-7 sm:pb-7"
            >
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={fieldClass}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={fieldClass}
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Email *
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={fieldClass}
                  placeholder="you@email.com"
                  autoComplete="email"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Project type
                </label>
                <select
                  value={form.projectType}
                  onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                  className={fieldClass}
                >
                  <option value="" className="bg-[#0a0a0f]">
                    Select a type
                  </option>
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-[#0a0a0f]">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Brief *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={cn(fieldClass, "resize-none")}
                  placeholder="What do you need? Timeline or budget helps."
                />
              </div>

              {status === "error" && (
                <p className="text-sm text-red-400">
                  Something went wrong. Please try again in a moment.
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={status === "loading"}
              >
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

              <p className="text-center text-[11px] text-slate-500">
                No spam. Just a clear next step for your project.
              </p>
            </form>
          </div>
        </div>
      )}
    </LeadPopupContext.Provider>
  );
}
