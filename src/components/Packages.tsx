import { Check, Info, ArrowRight } from 'lucide-react';
import { packages, whatsappLink } from '@/content';
import { Reveal, SectionHeading } from '@/components/ui/Section';

export function Packages() {
  return (
    <section id="packages" className="relative py-24 sm:py-28">
      <div
        className="pointer-events-none absolute right-1/4 top-0 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <SectionHeading
          label="Combined Packages"
          title={
            <>
              Bundle up and <span className="text-gradient">save more</span>
            </>
          }
          description="Ready-made packages that combine our most requested services at a better price than buying separately."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 120} className="h-full">
              <div
                className={`relative flex h-full flex-col overflow-hidden rounded-2xl p-[1.5px] ${
                  i === 2
                    ? 'bg-gradient-to-b from-violet-500 via-fuchsia-500 to-blue-500 shadow-2xl shadow-violet-600/25'
                    : 'bg-white/10'
                }`}
              >
                <div
                  className={`flex h-full flex-col rounded-2xl p-8 ${
                    i === 2 ? 'bg-night-850' : 'bg-night-800/80'
                  }`}
                >
                  {i === 2 && (
                    <span className="absolute right-6 top-6 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                      Best Value
                    </span>
                  )}
                  <h3 className="font-display text-lg font-semibold text-slate-200">{pkg.name}</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-bold text-gradient">{pkg.price}</span>
                    {pkg.period && <span className="text-sm text-slate-400">{pkg.period}</span>}
                  </div>
                  <p className="mt-3 text-sm text-slate-400">{pkg.blurb}</p>

                  <ul className="mt-6 flex-1 space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 p-0.5">
                          <Check className="h-3 w-3 text-emerald-400" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {pkg.note && (
                    <p className="mt-5 flex items-start gap-2 rounded-xl border border-amber-400/25 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-200/90">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      {pkg.note}
                    </p>
                  )}

                  <a
                    href={whatsappLink(
                      `Hi Creativeora! I'm interested in the "${pkg.name}" (${pkg.price}${pkg.period ?? ''}). Please share the next steps.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                      i === 2
                        ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:opacity-90'
                        : 'border border-white/15 bg-white/5 text-white hover:border-violet-400/50 hover:bg-violet-500/10'
                    }`}
                  >
                    {pkg.cta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
