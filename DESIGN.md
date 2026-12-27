# Design system

Rules for building UI in this repo. New pages (including the upcoming blog) use
these tokens and components. Don't write one-off styles for them.

## Principles

1. **Content first.** Reading is the product. Decoration never competes with text.
2. **One accent, used sparingly.** Links, primary actions and highlights only.
3. **Quiet surfaces.** Flat layers separated by a single border colour. No glows.
4. **Motion is feedback.** One easing curve, one hover effect per element, and
   everything respects `prefers-reduced-motion`.
5. **Shared layout.** Every section uses the same container and rhythm, so
   content edges line up down the page.

## Tokens (`src/app/globals.css`)

Use the semantic names only. Raw palette colours (`blue-500`, `gray-700`, hex
values) do not belong in components.

| Token                                   | Use                                   |
| --------------------------------------- | ------------------------------------- |
| `canvas`                                | Page background                       |
| `surface` / `surface-raised`            | Cards, footer, drawer                 |
| `surface-hover`                         | Hover state on surfaces               |
| `border` / `border-strong`              | Dividers, card outlines / emphasised  |
| `fg`                                    | Headings, emphasis                    |
| `fg-muted`                              | Body copy (the default `body` colour) |
| `fg-subtle`                             | Meta: dates, captions, hints          |
| `accent` / `accent-hover`               | Links, highlighted words, tag text    |
| `accent-strong` / `accent-strong-hover` | Filled backgrounds (primary button)   |
| `accent-soft`                           | Tinted backgrounds (tags)             |
| `code-string` / `code-number`           | Syntax highlighting only              |

Opacity modifiers on tokens are fine (`border-accent/30`, `bg-canvas/60`).

**Radius:** controls `rounded-lg`, media `rounded-xl`, cards `rounded-2xl`,
pills `rounded-full`.

## Layout

- `Container` (`components/ui/container.tsx`) sets width and side padding:
  `prose` (articles), `content` (default sections), `wide` (grids).
- `Section` + `SectionHeader` (`components/ui/section.tsx`) set the vertical
  rhythm (`py-24 sm:py-32`) and anchor offset. Each section has one `h2`.
- Heading order: one `h1` per page, `h2` per section, `h3` per card/item.

## Components (`src/components/ui`)

| Component               | When to use                                                       |
| ----------------------- | ----------------------------------------------------------------- |
| `Button` / `ButtonLink` | Actions. Variants `primary` (one per view), `secondary`, `ghost`  |
| `SmartLink`             | Any link. Handles external `target`/`rel`, mailto, `#`, next/link |
| `Tag` / `TagList`       | Static labels: technologies, topics, post tags                    |
| `Card`                  | Bordered surface for grouped content; `interactive` for hover     |
| `Reveal`                | The only scroll-in animation. Optional `delay`                    |

Site chrome (header, navigation, side rails, footer) lives in
`src/components/site`. Page-specific sections live in `src/components/<page>`.

## Motion (CSS, no animation library)

- Easing: `cubic-bezier(0.25, 0.25, 0, 1)`. Entrances take 600ms; CSS hover
  transitions use `duration-200`.
- Above the fold: `motion-safe:animate-fade-up` (`globals.css`), staggered with
  `[animation-delay:100ms]`.
- Below the fold: `Reveal`. Content is visible in the server HTML and is only
  hidden once JavaScript is running.
- Respect `prefers-reduced-motion`: use the `motion-safe:` variant in CSS and
  check the media query in JavaScript.

## Server vs client

Sections are server components by default. Mark a file `'use client'` only when
it needs state, effects or browser APIs. Wrap animated parts in `Reveal`
instead of turning the whole section into a client component.
