# Project memory

## Product intent & audience

- Single-page (long-scroll) marketing site for **Creativeora**, a digital services agency targeting local businesses, startups, shops, gyms, restaurants, and service providers.
- Core services: website development, social media management, video editing, AI creative services, SEO/digital marketing, branding/growth.
- Site must feel trustworthy enough to share directly with prospective clients; no invented team, awards, experience, or guaranteed results.
- All portfolio items are concept/demo projects, clearly labeled; real client media to replace them later.

## Brand personality & voice

- Modern, creative, affordable, direct — "We Build. We Create. We Grow."
- Confident but honest; avoids hype or unverifiable claims (no "guaranteed growth" language).
- Independent creative digital growth partner positioning.

## Visual design & UX direction

- Dark charcoal/near-black backgrounds; electric purple/violet/blue gradient accents; white type.
- Inter / Space Grotesk style fonts; Lucide icons for UI icons.
- Logo: hand-crafted vector SVG "C" mark (rounded dark badge, gradient "C" arc, growth-node dot) — same mark in navbar and footer; no AI-generated imagery.
- Hero with animated abstract background (gradient orbs, grid), smooth scrolling, subtle glassmorphism, animated section reveals.
- Mobile-first responsive layout, sticky responsive nav, accessible markup.
- Established patterns: full-screen hero with dual CTAs; service cards with image, benefit list, per-service enquiry CTA; tabbed pricing cards; 4-step process timeline (Discover → Plan → Create → Grow); benefits grid; multi-field enquiry form; rich footer.
- Portfolio showcase: six named demo projects (K16 Gym & Spa, The Saffron Table, Luxe Salon, UrbanCart, GlowSkin AI ad, Café Bloom) with premium stock mockup imagery; category filters; full case-study detail views (cover, summary, includes list, 3-image gallery, deliverables sidebar, pre-filled WhatsApp CTA).
- Amber "Concept Project" badge on every portfolio card and detail page, with explicit "not completed paid client work" statement.
- Contact section shows only WhatsApp and email (Instagram removed until account exists).

## Decisions, constraints & rationale

- All editable content centralized: site copy/prices/services/contact in `src/content.ts`; portfolio projects in `src/data/portfolio.ts` with top-of-file instructions for swapping images or adding videos (a video link auto-renders a player in detail view).
- Real contact details (owner-supplied): phone 84938-44738 (formatted +91 84938 44738) and email Hellocreativeora@gmail.com used site-wide, including WhatsApp deep-link CTAs with per-service/per-plan/per-project pre-filled messages.
- Instagram fully removed until the account is created.
- Enquiry form submits to a **Supabase `enquiries` table** (secure storage) with success/error states. Never commit tokens, keys, or credentials in code or memory; `.env` is gitignored.
- No claims, stats, or guarantees beyond the brief; pricing notes state ads spend, domain, hosting, third-party software costs are additional.
- All CTAs functional — no decorative buttons.
- Build verified: typecheck, production build, lint pass.
- **GitHub publishing state:** repo `github.com/Sattypvt/creativeora` exists but contains only the auto-generated README. The connected GitHub integration is **read-only** — all write attempts (bulk push and single-file writes) were refused with permission errors, so no project files have been uploaded. All 26 project files are ready for a single commit once write access is available.
- Blocked-push fallback offered to owner: reconnect GitHub with read/write scope, or push locally via git commands; `.gitignore` already excludes `.env` and heavy folders.

## Open questions & assumptions

- GitHub: will the owner reconnect the integration with write access, or push manually? Re-attempt full push once write access exists.
- Instagram: re-add once the owner creates the account.
- Backend: is Supabase the permanent submission service, or swap to email/CRM later?
- Portfolio media: premium stock photos stand in for real work; owner to supply real client photos/videos to swap in.
- INR (₹) pricing confirmed; monthly plans are enquiry-based — recurring-payment handling unresolved.