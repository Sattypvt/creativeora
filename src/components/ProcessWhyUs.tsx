import {
  Search,
  Map,
  Paintbrush,
  Rocket,
  Wallet,
  UserCheck,
  Sparkles,
  Lightbulb,
  MessagesSquare,
  Layers,
  Store,
  type LucideIcon,
} from 'lucide-react';
import { processSteps, whyUs } from '@/content';
import { Reveal, SectionHeading } from '@/components/ui/Section';

const stepIcons: Record<string, LucideIcon> = { Search, Map, Paintbrush, Rocket };
const whyIcons: Record<string, LucideIcon> = {
  Wallet,
  UserCheck,
  Sparkles,
  Lightbulb,
  MessagesSquare,
  Layers,
  Store,
};

export function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading
          label="Our Working Process"
          title={
            <>
              Simple, transparent, <span className="text-gradient">proven</span>
            </>
          }
          description="Four clear steps from first conversation to a growing online presence."
        />

        <div className="relative mt-16">
          <div
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent lg:block"
            aria-hidden="true"
          />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => {
              const Icon = stepIcons[step.icon] ?? Search;
              return (
                <Reveal key={step.step} delay={i * 140}>
                  <div className="relative flex flex-col items-center text-center">
                    <div className="relative">
                      <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 shadow-lg shadow-violet-600/40 ring-1 ring-white/20">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <span className="absolute -right-2 -top-2 z-20 flex h-6 w-6 items-center justify-center rounded-full border border-violet-400/50 bg-night-900 font-display text-[10px] font-bold text-violet-300">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-wider">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="relative py-24 sm:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[52rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/8 blur-[140px]"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <SectionHeading
          label="Why Choose Us?"
          title={
            <>
              The right partner for <span className="text-gradient">growing businesses</span>
            </>
          }
          description="Honest, affordable and creative — built for businesses that want results without the agency price tag."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((item, i) => {
            const Icon = whyIcons[item.icon] ?? Sparkles;
            return (
              <Reveal key={item.title} delay={(i % 3) * 110}>
                <div className="card-glass group flex h-full items-start gap-4 p-6 hover:border-violet-400/40">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/30 to-blue-600/30 text-violet-300 ring-1 ring-violet-400/30 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
