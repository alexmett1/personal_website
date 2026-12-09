# Antigravity — Personal Website

## Project Goal
Professional personal portfolio for Alex Mettenheimer, aimed at founders and hiring managers at early-stage (YC-backed) startups. Positions Alex across business operations, AI implementation and product execution. Off-white + muted blue, minimal aesthetic using Next.js App Router + Tailwind v4 + shadcn/ui.

## Tech Stack
- **Framework**: Next.js 16 (App Router, `src/` directory)
- **Styling**: Tailwind CSS v4 (CSS-first config in `globals.css`)
- **UI**: shadcn/ui components + custom components
- **Animation**: framer-motion (nav active indicator only)
- **Icons**: lucide-react
- **Language**: TypeScript (strict)

## Design System
### Colors
| Token | Value | Usage |
|-------|-------|-------|
| `primary` / `accent` / `ring` | `#34557A` (muted blue) | Links, active states, CTAs, focus rings |
| `accent-soft` | `#EAF0F6` | Tech chips, active nav pill, selection |
| `background` | `#F8F8F5` (off-white) | Page backgrounds |
| `foreground` | `#202020` (charcoal) | Body text |
| `card` | `#FFFFFF` | Card backgrounds |
| `muted` | `#F1F1EC` | Secondary surfaces |
| `muted-foreground` | `#5F5F5F` | Secondary text (AA contrast) |
| `border` | `#E2E2DC` | Dividers, card borders |

### Rules
- Use theme tokens (`text-primary`, `bg-accent-soft`, etc.), never hard-coded hex values
- No gradients, glows or decorative background effects; minimal shadows
- No dark mode — light theme only
- Animations: minimal and functional
- No exaggerated claims, invented metrics, dates, links or screenshots in content
- Keep links keyboard-accessible with visible `focus-visible` rings

## File Structure
```
src/
  app/                    # App Router pages
    globals.css           # Tailwind v4 theme tokens
    layout.tsx            # Root layout (metadata, skip link, NavBar, Footer)
    opengraph-image.tsx   # Shared Open Graph image (next/og); token hex values written out
    page.tsx              # Home: Hero → Experience → Work (#work, the only Work location; /projects redirects here) → Approach → About → Contact
    about/page.tsx        # About section
    experience/page.tsx   # Experience section
    contact/page.tsx      # Contact section
  components/
    sections/             # Page sections, shared by home and the routes
      hero.tsx, experience.tsx, work.tsx, project-card.tsx,
      approach.tsx ("How I evaluate problems"), about.tsx, contact.tsx, section-heading.tsx
    ui/                   # UI primitives (shadcn + custom)
      button.tsx          # shadcn Button
      tubelight-navbar.tsx
    footer.tsx            # Site footer
  lib/
    utils.ts              # cn() utility
    projects.ts           # Project data + showOutwriteRepo flag. Optional fields render only when set
    site.ts               # Résumé URL + contact/social links
    metadata.ts           # pageMetadata(): per-page title, description, OG + Twitter with the shared image
public/
  alex.jpg                # Headshot
  Alex_Mettenheimer_Resume.pdf  # Résumé (nav + hero; old name redirects in next.config.ts)
```

## Adding New Components
1. Create file in `src/components/ui/`
2. Add `"use client"` directive if using hooks/framer-motion
3. Replace default colors with theme tokens (`text-primary`, `bg-background`, etc.)
4. Import `cn` from `@/lib/utils` for conditional classes
5. Export named component (not default)

## Self-Checklist (run after changes)
```bash
npm run build        # Must pass with zero errors
npm run lint         # Fix all lint warnings
npm run dev          # Verify pages render correctly
```

## Commands
```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run lint         # Run ESLint
```
