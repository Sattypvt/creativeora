import { Check, Target, Eye, Compass, BadgeCheck } from 'lucide-react';
import { about } from '@/content';
import { Reveal, SectionHeading } from '@/components/ui/Section';

const pillars = [
  { icon: Target, title: 'Our Mission', text: about.mission },
  { icon: Eye, title: 'Our Vision', text: about.vision },
  { icon: Compass, title: 'Our Approach', text: about.approach },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <SectionHeading
          label="About Us"
          title={
            <>
              Your creative <span className="text-gradient">digital growth partner</span>
            </>
          }
        />

        <Reveal delay={100} className="mx-auto mt-8 max-w-3xl text-center">
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            Creativeora is an independent digital services venture focused on helping
            businesses establish and grow their online presence. We combine creativity, technology
            and affordable digital solutions — so shops, gyms, restaurants, salons, startups and
            service providers can look world-class online without world-class budgets.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 120}>
              <div className="card-glass group h-full p-8 hover:border-violet-400/40 hover:bg-white/[0.06]">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/30 to-blue-600/30 text-violet-300 ring-1 ring-violet-400/30 transition-transform duration-300 group-hover:scale-110">
                  <pillar.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-semibold">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{pillar.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150} className="mt-10">
          <div className="relative overflow-hidden rounded-2xl border border-violet-400/25 bg-gradient-to-br from-violet-600/15 via-night-800 to-blue-600/15 p-8 sm:p-10">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-fuchsia-500/20 blur-[80px]"
              aria-hidden="true"
            />
            <div className="flex items-start gap-4">
              <BadgeCheck className="mt-1 h-8 w-8 shrink-0 text-violet-300" />
              <div>
                <h3 className="font-display text-xl font-semibold">Why businesses work with us</h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {about.why}
                </p>
                <ul className="mt-5 grid gap-2.5 text-sm text-slate-300 sm:grid-cols-2">
                  {[
                    'Direct, honest communication',
                    'Transparent, affordable pricing',
                    'Modern AI-assisted workflows',
                    'Work built around your goals',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
