import { useState, useEffect } from 'react';
import {
  FlaskConical,
  ArrowUpRight,
  ArrowLeft,
  Check,
  Play,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  portfolioCategories,
  portfolioProjects,
  type PortfolioProject,
} from '@/data/portfolio';
import { whatsappLink } from '@/content';
import { Reveal, SectionHeading } from '@/components/ui/Section';

function ConceptBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-night-950/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-md">
      <FlaskConical className="h-3 w-3" />
      Concept Project
    </span>
  );
}

function ProjectDetail({
  project,
  onBack,
}: {
  project: PortfolioProject;
  onBack: () => void;
}) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.slug]);

  const wa = whatsappLink(
    `Hi Creativeora! I saw the "${project.title}" concept in your portfolio. I'd love something like this for my business.`
  );

  return (
    <div className="container-site pb-24 pt-28 sm:pt-32">
      <button
        type="button"
        onClick={onBack}
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition-all duration-300 hover:border-violet-400/50 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all work
      </button>

      <Reveal>
        <div className="flex flex-wrap items-center gap-3">
          <span className="section-label !py-1">{project.category}</span>
          <ConceptBadge />
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-2 font-display text-lg text-violet-300 sm:text-xl">{project.tagline}</p>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {project.summary}
        </p>
      </Reveal>

      <Reveal delay={120}>
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/10">
          {project.videoUrl ? (
            <video
              src={project.videoUrl}
              controls
              playsInline
              className="aspect-video w-full object-cover"
            />
          ) : (
            <>
              <img
                src={project.cover}
                alt={`${project.title} concept preview`}
                className="aspect-video w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-night-950/40 transition-colors hover:bg-night-950/30">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-night-950/60 backdrop-blur-md">
                  <Play className="ml-0.5 h-6 w-6 text-white" />
                </span>
              </div>
              <p className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-night-950/70 px-4 py-1.5 text-xs text-slate-300 backdrop-blur-md">
                Demo concept preview — real project media can be added here
              </p>
            </>
          )}
        </div>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-3">
        <Reveal delay={100} className="lg:col-span-2">
          <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
            <Layers className="h-5 w-5 text-violet-300" />
            What this concept includes
          </h2>
          <ul className="mt-5 space-y-3">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3 text-sm text-slate-300 sm:text-base">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
                  <Check className="h-3 w-3 text-emerald-400" />
                </span>
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {project.gallery.map((image, i) => (
              <div key={image} className="overflow-hidden rounded-xl border border-white/10">
                <img
                  src={image}
                  alt={`${project.title} concept visual ${i + 1}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div className="card-glass sticky top-24 p-7">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
              <Sparkles className="h-5 w-5 text-violet-300" />
              Deliverables
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7 w-full">
              I want something like this
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-4 text-center text-[11px] leading-relaxed text-slate-500">
              This is a demonstration concept, not completed client work.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export function Portfolio() {
  const [category, setCategory] = useState('All');
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const openProject = portfolioProjects.find((p) => p.slug === openSlug) ?? null;

  if (openProject) {
    return (
      <div id="portfolio">
        <ProjectDetail project={openProject} onBack={() => setOpenSlug(null)} />
      </div>
    );
  }

  const items =
    category === 'All'
      ? portfolioProjects
      : portfolioProjects.filter((item) => item.category === category);

  return (
    <section id="portfolio" className="relative py-24 sm:py-28">
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <SectionHeading
          label="Our Work"
          title={
            <>
              Ideas we&apos;ve built, <span className="text-gradient">concepts we love</span>
            </>
          }
          description="Demonstration concepts that show the quality and style we can create for your business. Click any project to see the full breakdown."
        />

        <Reveal delay={100}>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {portfolioCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:text-sm ${
                  category === cat
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-600/30'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:border-violet-400/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.slug} delay={(i % 3) * 100} className="h-full">
              <button
                type="button"
                onClick={() => setOpenSlug(item.slug)}
                className="card-glass group flex h-full w-full flex-col overflow-hidden text-left hover:border-violet-400/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                aria-label={`Open ${item.title} concept project details`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.cover}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night-900 via-night-900/30 to-transparent" />
                  <ConceptBadge />
                  <span className="absolute bottom-3 right-4 text-[11px] font-medium uppercase tracking-wider text-slate-300">
                    {item.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="flex items-center gap-1.5 font-display text-lg font-semibold">
                    {item.title}
                    <ArrowUpRight className="h-4 w-4 text-violet-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </h3>
                  <p className="mt-1 text-sm font-medium text-violet-300">{item.tagline}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                    {item.summary.length > 120 ? `${item.summary.slice(0, 120)}…` : item.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 transition-colors group-hover:text-white">
                    View project
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <p className="mt-8 text-center text-xs text-slate-500">
            All projects shown are demonstration concepts created to showcase our style — not
            completed paid client work. Images and video previews can be replaced with real client
            projects as they are added.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
