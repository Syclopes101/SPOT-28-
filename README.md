# SPOT 28 — Botanical Dispensary & Wellness Lounge

Complete, deployment-ready website, **Owner Merchandise Studio**, and **PDF Lookbook & Menu Preview** for **Spot 28** (`255 Rose Avenue, Lenasia, Gauteng, South Africa`).

---

## Included Download-Ready Deliverables

1. **`SPOT-28-Menu-Preview.pdf`** — Standalone 2-page dark-luxury editorial PDF preview of the brand lookbook, location & hours, and full reserve merchandise menu.
2. **`SPOT-28-Website-Ready-To-Deploy.zip`** — Pre-built static production bundle (`index.html`, compiled CSS/JS, studio product imagery, SPA routing rules, and `SPOT-28-Menu-Preview.pdf`). Drop straight into Netlify Drop, cPanel/Apache/Nginx, Cloudflare Pages, or any static web host—no build step needed.
3. **`SPOT-28-Full-Project-Source.zip`** — Clean React + TypeScript + Tailwind CSS + Vite source code (excluding `node_modules`) ready for Vercel, GitHub, or local customization.

---

## Live Routes & Owner Controls

- **`/`** — Main Spot 28 Dispensary Website (18+ Age Gate, Sticky Nav, Hero, Interactive Filterable Menu, Experience & Lounge, Location & Embedded Google Map, Floating WhatsApp Concierge).
- **`/owner`** (or click **"Owner Studio"** in the navbar/footer) — Dedicated Owner Portal (Default PIN: **`2828`**):
  - Add, edit, reorder, or delete strains, edibles, vapes, and accessories.
  - Upload custom product photos from a phone/computer or pick studio presets.
  - Toggle **In Stock** vs **Restocking Soon** in one tap.
  - Update the WhatsApp phone number once (auto-updates every inquiry link site-wide), edit trading hours, or toggle a top **Fresh Harvest Announcement Banner**.
  - Export/import catalog JSON backups.
- **`/pdf-preview`** (or click **"PDF Menu"** in the navbar) — Live A4 Printable Menu sheet synced with the Owner Studio, with **Dark Luxury** and **Ink-Saver Ivory** print themes plus a direct PDF download button.

---

## Local Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production bundle into dist/
```

Default baseline placeholders can also be edited directly in **`src/data/spot28Config.ts`**.
