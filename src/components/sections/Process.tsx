import SectionHeading from "@/components/ui/SectionHeading";
import { WORK_PROCESS } from "@/lib/constants";

export default function Process() {
  return (
    <section id="process" className="relative bg-section py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Process"
          title="How We'll Work Together"
          description="A proven workflow that keeps projects on track, on budget, and aligned with your goals."
        />

        <div className="relative mt-16">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-orange-500/50 via-[#ff6a00]/40 to-transparent md:left-1/2 md:block" />

          <div className="space-y-12">
            {WORK_PROCESS.map((step, index) => (
              <div
                key={step.step}
                className={`relative flex flex-col gap-6 md:flex-row md:items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div
                    className={`rounded-2xl border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] ${
                      index % 2 === 0 ? "md:ml-auto md:max-w-md" : "md:mr-auto md:max-w-md"
                    }`}
                  >
                    <span className="font-mono text-sm font-bold text-[#ff6a00]">{step.step}</span>
                    <h3 className="mt-2 text-lg font-semibold text-neutral-900">{step.title}</h3>
                    <p className="mt-2 text-sm text-neutral-600">{step.description}</p>
                  </div>
                </div>

                <div className="absolute left-8 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-orange-400 bg-section md:left-1/2 md:block" />

                <div className="hidden flex-1 md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
