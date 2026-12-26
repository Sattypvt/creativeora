import { Mail, MessageCircle, ArrowUp } from 'lucide-react';
import { site, whatsappLink, services } from '@/content';
import { LogoMark } from '@/components/ui/Logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-night-950">
      <div className="container-site py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-9 w-9" />
              <span className="font-display text-lg font-semibold tracking-tight">
                Creativeora
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {site.tagline} We help local businesses, startups and shops grow online with websites,
              social media, creative content and AI-powered digital services.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={`mailto:${site.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:border-violet-400/50 hover:text-violet-300"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:border-emerald-400/50 hover:text-emerald-300"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer services">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-300">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-slate-400 transition-colors hover:text-violet-300"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer quick links">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-300">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { href: '#pricing', label: 'Pricing' },
                { href: '#packages', label: 'Packages' },
                { href: '#portfolio', label: 'Portfolio' },
                { href: '#process', label: 'Our Process' },
                { href: '#contact', label: 'Contact' },
                { href: '#about', label: 'About Us' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-violet-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-300">
              Start a Project
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Ready to grow your business online? Get a free consultation and a custom quotation
              within 24 hours.
            </p>
            <a href="#contact" className="btn-primary mt-5 !px-5 !py-2.5 text-xs">
              Get a Free Quote
            </a>
            <a
              href="#home"
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to top
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
