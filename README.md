# Lament Docs

Official documentation, architecture guides, and API reference for the **Lament** audio streaming ecosystem.

> [!IMPORTANT]
> **Private Infrastructure & API Notice**
> Lament is a private, non-open-source project. The backend API is strictly closed to third-party public access to maintain system integrity, protect limited server capacity, and stay within Edge quota allocations.

## Stack

- **Framework**: SvelteKit (Svelte 5 Runes)
- **Content Engine**: MDsveX (`.svx`) & Mermaid Flowcharts
- **Styling**: TailwindCSS v4
- **Deployment**: Cloudflare Pages

## Languages

English is the default at `/path`, Indonesian is at `/id/path`. Both use the same routes and components.

- Pages: `content/**` in English, with the translation in the same place under `content/id/**`. Order, method and endpoint come from the English file. Internal links in Indonesian pages start with `/id/`.
- Interface text: `src/lib/i18n.ts`, keyed by the English text.
- `bun run test` builds the site and fails when a page is missing in one language or an internal link is dead.

Built for [Lament](https://lament.rynds.my.id).
