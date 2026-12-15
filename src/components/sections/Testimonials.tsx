import { Star, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-section-alt py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Testimonials"
          title="What Clients Say"
          description="Placeholder reviews — replace with your real client testimonials."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.name}>
              <GlassCard className="relative h-full">
                <Quote className="absolute right-6 top-6 h-8 w-8 text-orange-500/20" />
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-4 text-neutral-700">&ldquo;{testimonial.content}&rdquo;</p>
                <div className="mt-6 border-t border-black/10 pt-4">
                  <p className="font-semibold text-neutral-900">{testimonial.name}</p>
                  <p className="text-sm text-neutral-500">{testimonial.role}</p>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
