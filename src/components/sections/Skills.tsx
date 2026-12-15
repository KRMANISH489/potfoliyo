import {
  Code2,
  Server,
  Database,
  Layout,
  Wrench,
  Rocket,
  Search,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { SKILL_CATEGORIES } from "@/lib/constants";

const icons = [Code2, Server, Database, Layout, Wrench, Rocket, Search];

export default function Skills() {
  return (
    <section id="skills" className="relative bg-section py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Skills"
          title="Technologies I Work With"
          description="The stack I use to build sites, and the SEO work that helps those sites get found."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = icons[index] || Code2;
            return (
              <div key={category.title}>
                <GlassCard className="h-full">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/20 to-[#ff6a00]/15">
                      <Icon className="h-6 w-6 text-[#ff6a00]" />
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-black/10 bg-black/[0.03] px-3 py-1.5 text-sm text-neutral-700 transition-colors hover:border-orange-500/30 hover:text-[#ff6a00]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
