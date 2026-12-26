import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { hero, whatsappLink } from '@/content';

function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute left-[8%] top-[16%] h-72 w-72 animate-float rounded-full bg-violet-600/25 blur-[110px]" />
      <div className="absolute right-[6%] top-[28%] h-80 w-80 animate-float-slow rounded-full bg-fuchsia-600/20 blur-[120px]" />
      <div className="absolute bottom-[8%] left-[32%] h-72 w-72 animate-float rounded-full bg-blue-600/25 blur-[110px]" />
      <div
        className="absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 35%, black 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 35%, black 20%, transparent 75%)',
        }}
      />
      <div className="absolute left-[14%] top-[22%] h-16 w-16 animate-float rounded-2xl border border-violet-400/30 backdrop-blur-sm" style={{ animationDelay: '-2s' }} />
      <div className="absolute right-[18%] top-[58%] h-10 w-10 animate-float rounded-full border border-fuchsia-400/30" style={{ animationDelay: '-4s' }} />
      <div className="absolute left-[70%] top-[14%] h-6 w-6 animate-float rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 opacity-60" style={{ animationDelay: '-1s' }} />
      <div className="absolute left-[24%] top-[68%] h-12 w-12 animate-spin-slow rounded-xl border border-blue-400/25" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <AnimatedBackground />

      <div className="container-site relative z-10 flex flex-col items-center pb-24 pt-36 text-center">
        <div
          className="animate-[fadeUp_0.8s_ease-out_both] inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {hero.intro}
        </div>

        <h1
          className="mt-7 max-w-4xl animate-[fadeUp_0.8s_ease-out_0.15s_both] font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl"
        >
          {hero.headline.split(' ').map((word, i) =>
            ['SEEN.', 'DESERVES'].includes(word) ? (
              <span key={i} className="text-gradient">{word} </span>
            ) : (
              <span key={i}>{word} </span>
            )
          )}
        </h1>

        <p
          className="mt-6 max-w-2xl animate-[fadeUp_0.8s_ease-out_0.3s_both] text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          {hero.subheading}
        </p>

        <div
          className="mt-10 flex animate-[fadeUp_0.8s_ease-out_0.45s_both] flex-col gap-4 sm:flex-row"
        >
          <a href="#services" className="btn-primary">
            Explore Our Services
            <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#contact" className="btn-secondary">
            Let&apos;s Work Together
          </a>
        </div>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex animate-[fadeUp_0.8s_ease-out_0.6s_both] items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-emerald-400"
        >
          <MessageCircle className="h-4 w-4" />
          Prefer WhatsApp? Message us instantly
        </a>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
          <div className="h-2 w-1 animate-bounce rounded-full bg-violet-400" />
        </div>
      </a>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
