import {
  Globe,
  Share2,
  Clapperboard,
  Sparkles,
  TrendingUp,
  PenTool,
  Check,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react';
import { services, whatsappLink, type Service } from '@/content';
import { Reveal, SectionHeading } from '@/components/ui/Section';

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Share2,
  Clapperboard,
  Sparkles,
  TrendingUp,
  PenTool,
};

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = iconMap[service.icon] ?? Globe;
  const wa = whatsappLink(
    `Hi Creativeora! I'm interested in your ${service.title} service. Could you share more details?`
  );

  return (
    <Reveal delay={(index % 3) * 120}>
      <article className="card-glass group flex h-full flex-col overflow-hidden hover:border-violet-400/40 hover:shadow-2xl hover:shadow-violet-600/10">
        <div className="relative h-48 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night-900 via-night-900/40 to-transparent" />
          <div className="absolute bottom-4 left-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-600/40 ring-1 ring-white/20">
            <Icon className="h-5 w-5" />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="font-display text-xl font-semibold">{service.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{service.description}</p>

          <ul className="mt-4 space-y-2">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                {benefit}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {service.items.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-6">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full !py-2.5 text-sm hover:!border-emerald-400/50 hover:!bg-emerald-500/10"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-28">
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <SectionHeading
          label="Our Services"
          title={
            <>
              Everything your business needs <span className="text-gradient">to grow online</span>
            </>
          }
          description="Six core services, one goal — making your business impossible to ignore on the internet."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
