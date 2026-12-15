import { Check, Clock } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { PRICING_PLANS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

function planLink(name: string) {
  const text = `Hi, I want the ${name} package. Please share the next steps.`;
  return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}

export default function Pricing() {
  return (
    <section id="pricing" className="relative bg-section-alt py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Pricing"
          title="Packages That Stay Simple"
          description="Clear starting prices for an informative page, a business website, or an online store. Domain and hosting are not included."
        />

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                "relative flex h-full flex-col rounded-2xl border bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-8",
                plan.popular
                  ? "border-orange-400/50 shadow-[0_8px_28px_rgba(255,106,0,0.12)]"
                  : "border-black/[0.06]"
              )}
            >
              {plan.popular && (
                <span className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-[#ff6a00] to-[#e85d00] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  Popular
                </span>
              )}

              <div>
                <h3 className="text-lg font-semibold uppercase tracking-wide text-neutral-900">
                  {plan.name}
                </h3>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-neutral-600">
                  <Clock className="h-4 w-4 text-[#ff6a00]" />
                  Delivery: {plan.delivery}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-base text-neutral-500 line-through">₹{plan.oldPrice}</p>
                <p className="mt-1 text-4xl font-bold tracking-tight text-neutral-900">
                  ₹{plan.price}
                </p>
                <p className="mt-1 h-5 text-sm text-neutral-500">{plan.unit}</p>
              </div>

              <ul className="mt-6 flex-1 space-y-3 border-t border-black/10 pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-neutral-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#ff6a00]" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  href={planLink(plan.name)}
                  external
                  variant={plan.popular ? "primary" : "outline"}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
                <p className="mt-4 text-center text-xs text-neutral-500">
                  Domain & hosting not included
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
