import { useState } from 'react';
import { Check, X, Sparkles, ArrowRight } from 'lucide-react';
import { pricingGroups, pricingDisclaimer, customQuoteLine, whatsappLink } from '@/content';
import { Reveal, SectionHeading } from '@/components/ui/Section';

export function Pricing() {
  const [active, setActive] = useState(0);
  const group = pricingGroups[active];

  const wa = (plan: string, price: string) =>
    whatsappLink(
      `Hi Creativeora! I'd like to get started with the "${plan}" plan (${price}). Please share the next steps.`
    );

  return (
    <section id="pricing" className="relative py-24 sm:py-28">
      <div
        className="pointer-events-none absolute left-0 top-1/4 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <SectionHeading
          label="Pricing"
          title={
            <>
              Clear pricing, <span className="text-gradient">no surprises</span>
            </>
          }
          description="Professional work at prices small businesses can afford. Pick a plan — or ask for a custom quotation."
        />

        <Reveal delay={100}>
          <div
            className="mt-10 flex flex-wrap justify-center gap-2"
            role="tablist"
            aria-label="Pricing categories"
          >
            {pricingGroups.map((g, i) => (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                  active === i
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-600/30'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:border-violet-400/40 hover:text-white'
                }`}
              >
                {g.title}
              </button>
            ))}
          </div>
          <p className="mt-3 text-center text-xs font-medium uppercase tracking-widest text-slate-500">
            {group.note}
          </p>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 lg:grid-rows-1">
          {group.tiers.map((tier, i) => (
            <Reveal key={`${group.id}-${tier.name}`} delay={i * 80} className="h-full">
              <div
                className={`card-glass relative flex h-full flex-col p-6 ${
                  tier.featured
                    ? 'border-violet-400/50 bg-gradient-to-b from-violet-600/15 to-white/[0.04] shadow-xl shadow-violet-600/15'
                    : 'hover:border-white/20'
                }`}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    <Sparkles className="h-3 w-3" /> Popular
                  </span>
                )}
                <h3 className="font-display text-base font-semibold text-slate-100">{tier.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-bold">{tier.price}</span>
                  {tier.period && <span className="text-sm text-slate-400">{tier.period}</span>}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{tier.blurb}</p>

                <ul className="mt-4 flex-1 space-y-2">
                  {tier.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2 text-xs text-slate-300">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      {inc}
                    </li>
                  ))}
                  {tier.excludes?.map((exc) => (
                    <li key={exc} className="flex items-start gap-2 text-xs text-slate-500">
                      <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400/70" />
                      {exc}
                    </li>
                  ))}
                </ul>

                <a
                  href={wa(tier.name, tier.price + (tier.period ?? ''))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-5 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                    tier.featured
                      ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:opacity-90'
                      : 'border border-white/15 bg-white/5 text-white hover:border-violet-400/50 hover:bg-violet-500/10'
                  }`}
                >
                  Get Started
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-violet-400/40 bg-violet-500/5 p-7 text-center">
            <h3 className="font-display text-lg font-semibold">Need a custom quotation?</h3>
            <p className="max-w-2xl text-sm text-slate-400">{customQuoteLine}</p>
            <a href="#contact" className="btn-primary !py-2.5">
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-slate-500">
            {pricingDisclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
