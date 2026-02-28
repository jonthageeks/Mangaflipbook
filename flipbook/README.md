# Living Canvas — Interactive Manga Lead Engine

## Setup & Developer Guide

---

### Table of Contents

1. [Quick Start](#quick-start)
2. [Project Structure](#project-structure)
3. [Adding Your Own Manga Pages](#adding-your-own-manga-pages)
4. [Configuring Parallax Depth](#configuring-parallax-depth)
5. [Setting Up Clickable Props](#setting-up-clickable-props)
6. [Artist Vision Mode](#artist-vision-mode)
7. [3D Studio & Commission Form](#3d-studio--commission-form)
8. [Heatmap Analytics](#heatmap-analytics)
9. [Customizing the Theme](#customizing-the-theme)
10. [Connecting Email to a Backend](#connecting-email-to-a-backend)
11. [Deployment](#deployment)
12. [Troubleshooting](#troubleshooting)

---

## Quick Start

### Requirements
- **Node.js** 18+ ([download](https://nodejs.org))
- **npm** 9+ (ships with Node)

### Install & Run

```bash
# 1. Navigate to the project folder
cd flipbook

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000/canvas](http://localhost:3000/canvas) to see the reader.

### Available Routes

| Route | Purpose |
|-------|---------|
| `/` | Drag-and-drop page editor |
| `/viewer` | Basic read-only viewer |
| `/canvas` | **Living Canvas** — the immersive parallax reader |
| `/analytics` | Heatmap analytics dashboard |

---

## Project Structure

```
flipbook/
├── app/
│   ├── canvas/page.tsx        ← Living Canvas reader route
│   ├── analytics/page.tsx     ← Heatmap dashboard route
│   ├── viewer/page.tsx        ← Basic viewer route
│   ├── page.tsx               ← Editor route
│   ├── layout.tsx             ← Root layout (imports all CSS)
│   └── globals.css
├── components/
│   ├── LivingCanvasReader.tsx  ← Main parallax reader
│   ├── ParallaxLayer.tsx       ← Per-element 3D transform
│   ├── EmailGateModal.tsx      ← Artist Vision email gate
│   ├── PropLeadPopup.tsx       ← Clickable prop lead popup
│   ├── ArtistVisionPanel.tsx   ← Layer toggle panel
│   ├── StudioEnvironment.tsx   ← 3D artist studio
│   ├── CommissionForm.tsx      ← Work inquiry form
│   ├── AnalyticsDashboard.tsx  ← Heatmap dashboard
│   ├── FlipBook.tsx            ← Editor flip book
│   ├── PageCanvas.tsx          ← Editor canvas
│   ├── PropertiesPanel.tsx     ← Element properties (depth, layers, props)
│   ├── Toolbar.tsx             ← Editor toolbar
│   └── ...
├── hooks/
│   ├── useFlipbookStore.ts     ← Editor Zustand store
│   ├── useLivingCanvasStore.ts ← Reader state (email, layers, heatmap)
│   └── useHeatmap.ts           ← Dwell/zoom tracking hook
├── lib/
│   ├── types.ts                ← All TypeScript types
│   ├── demoData.ts             ← Demo manga pages (replace with yours)
│   └── utils.ts                ← Helpers (cn, uid)
├── styles/
│   ├── canvas.css              ← Living Canvas cinematic theme
│   └── editor.css              ← Editor styles
├── public/
│   └── demo/                   ← Demo manga images
├── package.json
├── next.config.js
└── tsconfig.json
```

---

## Adding Your Own Manga Pages

### Option A: Use the Visual Editor

1. Go to `http://localhost:3000/` (the editor)
2. Click **"Images → Pages"** in the toolbar to bulk-import your manga panels
3. Or drag-and-drop images directly onto the canvas
4. Use the **Properties Panel** on the left to set depth, layer tags, and clickable props
5. Click **"Export JSON"** to save your project

### Option B: Edit the Demo Data File

Open `lib/demoData.ts` and replace the demo pages with your own:

```typescript
// lib/demoData.ts
import type { Page } from "./types";

export const DEMO_PAGES: Page[] = [
  {
    id: "page-1",
    elements: [
      {
        id: "bg-1",
        type: "image",
        src: "/your-images/background.png",  // put images in public/
        x: 0, y: 0, width: 900, height: 1200,
        depth: 0.15,           // low depth = subtle parallax
        layerTag: "background",
        category: "architecture",
      },
      {
        id: "character-1",
        type: "image",
        src: "/your-images/hero.png",
        x: 200, y: 100, width: 500, height: 700,
        depth: 0.85,           // high depth = strong parallax
        layerTag: "foreground",
        category: "character",
        isClickableProp: true,
        propLabel: "Hero's Enchanted Blade",
        propAssetType: "3d-model",
      },
    ],
  },
  // Add more pages...
];
```

### Image Guidelines

| Property | Recommended |
|----------|------------|
| **Format** | PNG (for transparency) or JPG |
| **Design space** | 900 × 1200 px (3:4 ratio) |
| **Background layers** | Full 900×1200, no transparency |
| **Character layers** | Cropped with transparent background |
| **File location** | Place in `public/your-folder/` |

> **Tip:** For the best parallax effect, separate your art into 2–4 layers: background, midground, foreground character(s), and optional text/FX overlay.

---

## Configuring Parallax Depth

Every element has a `depth` value from **0 to 1**:

| Value | Effect | Best For |
|-------|--------|----------|
| `0.0` | Static, no movement | Solid backgrounds |
| `0.1–0.3` | Subtle drift | Distant scenery, skies |
| `0.4–0.6` | Moderate shift | Midground props, buildings |
| `0.7–0.9` | Strong movement | Main characters, foreground objects |
| `1.0` | Maximum parallax | Floating text, FX, particles |

**In the editor:** Select an element → scroll down to "Living Canvas" → drag the **Depth** slider.

**In code:** Set `depth: 0.85` on any element in `demoData.ts`.

---

## Setting Up Clickable Props

Turn any element into a lead conversion point:

### In the Editor
1. Select an element
2. Check **"Clickable Prop"**
3. Enter a **Prop Label** (e.g., "Dragon's Blade Katana")
4. Choose an **Asset Type**: 3D Model, Wallpaper, Brush Pack, or PSD

### In Code
```typescript
{
  id: "sword-1",
  type: "image",
  src: "/images/sword.png",
  x: 300, y: 200, width: 200, height: 400,
  depth: 0.8,
  layerTag: "foreground",
  // ↓ Clickable prop config ↓
  isClickableProp: true,
  propLabel: "Shadow Reaver Katana",
  propAssetType: "3d-model",    // "3d-model" | "wallpaper" | "brush-pack" | "psd"
  category: "weapon",           // for heatmap tracking
}
```

### What the Reader Sees
1. **Hover** → purple glow border + badge with prop name
2. **Click** → glassmorphism popup: *"Want the 3D Model for this Shadow Reaver Katana? Join the Artist's Inner Circle."*
3. **Submit email** → popup shows "You're in the Inner Circle!" confirmation

---

## Artist Vision Mode

### How It Works
- Reader clicks **"Artist Vision"** in the bottom bar
- If not unlocked → **email gate modal** appears
- After email submission → **layer toggle panel** slides in from the right
- Reader can toggle: Foreground, Midground, Background, **Sketches**, **3D Models**

### Adding Sketch Layers
Create a sketch version of your art and add it as a separate element on the same page:

```typescript
{
  id: "sketch-hero",
  type: "image",
  src: "/images/hero-sketch.png",
  x: 200, y: 100, width: 500, height: 700,  // same position as finished art
  depth: 0.85,
  layerTag: "sketch",       // ← this makes it a sketch layer
  isSketchLayer: true,
  category: "character",
}
```

Sketch and model layers are **hidden by default** and only visible after the reader unlocks Artist Vision and toggles them on.

---

## 3D Studio & Commission Form

### Customizing the Studio
The studio is in `components/StudioEnvironment.tsx`. Key areas to customize:

- **`coverImage`** prop — change the book cover shown on the desk
- **Shelf items** — modify the `.studio-shelf-item` elements
- **Colors** — edit CSS variables in `styles/canvas.css`

### Commission Form Fields
Edit `components/CommissionForm.tsx` to customize:

```typescript
// Commission types — add or remove options
<option value="character-design">Character Design</option>
<option value="storyboarding">Storyboarding</option>
<option value="custom-illustration">Custom Illustration</option>
<option value="concept-art">Concept Art</option>
<option value="manga-chapter">Manga Chapter</option>

// Budget ranges
<option value="under-500">Under $500</option>
<option value="500-1000">$500 – $1,000</option>
<option value="1000-3000">$1,000 – $3,000</option>
<option value="3000-plus">$3,000+</option>
```

Commission submissions are saved to `localStorage` under key `commission-leads`. You can retrieve them in the browser console:

```javascript
JSON.parse(localStorage.getItem("commission-leads"))
```

---

## Heatmap Analytics

### Viewing Analytics
Navigate to `http://localhost:3000/analytics` to see:

- **Interest Profile** — bar chart showing time spent per category
- **Auto-Tailored Follow-Up** — recommended portfolio to send based on interests
- **Element Engagement Data** — per-element dwell time and zoom counts

### Element Categories
Assign categories to elements for meaningful analytics:

| Category | Track When Reader Dwells On |
|----------|---------------------------|
| `architecture` | Buildings, cities, environments |
| `character` | Characters, portraits, poses |
| `weapon` | Swords, gear, props |
| `landscape` | Nature, mountains, sky |
| `creature` | Monsters, animals, fantasy beings |

Set via `category: "architecture"` on any element in the data or in the editor's "Category (Heatmap)" field.

### How Tracking Works
- **Dwell time**: Recorded when the mouse hovers over an element for 500ms+
- **Zoom events**: Tracked on pinch/scroll-zoom interactions
- **Data storage**: `localStorage` under key `living-canvas-store`

---

## Customizing the Theme

All visual styling lives in `styles/canvas.css`. Key CSS variables to customize:

```css
:root {
  --canvas-bg: #06060e;              /* Page background */
  --canvas-surface: #0e0e1a;         /* Surface color */
  --canvas-card: #14142a;            /* Card background */
  --canvas-accent: #6c5ce7;          /* Primary accent (purple) */
  --canvas-accent2: #a855f7;         /* Secondary accent */
  --canvas-glow: rgba(108, 92, 231, 0.35);  /* Glow effects */
  --canvas-text: #e8e6f0;            /* Text color */
  --canvas-text-dim: #8b87a0;        /* Muted text */
  --canvas-border: rgba(255, 255, 255, 0.06);
  --canvas-glass: rgba(14, 14, 26, 0.75);    /* Glass background */
  --canvas-glass-border: rgba(255, 255, 255, 0.1);
}
```

### Common Customizations

**Change accent color to red:**
```css
--canvas-accent: #e74c3c;
--canvas-accent2: #ff6b6b;
--canvas-glow: rgba(231, 76, 60, 0.35);
```

**Change accent color to gold:**
```css
--canvas-accent: #f39c12;
--canvas-accent2: #f1c40f;
--canvas-glow: rgba(243, 156, 18, 0.35);
```

---

## Connecting Email to a Backend

By default, emails are stored in `localStorage`. To connect to a real email service:

### Mailchimp Example
Edit `hooks/useLivingCanvasStore.ts`, find `unlockArtistVision`:

```typescript
unlockArtistVision: async (email: string) => {
  // Send to Mailchimp
  await fetch("/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  set({ artistVisionUnlocked: true, capturedEmail: email, showEmailGate: false });
},
```

Then create `app/api/subscribe/route.ts`:

```typescript
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email } = await req.json();
  // Add your Mailchimp/ConvertKit/Sendinblue API call here
  // Example: await addToMailchimp(email, listId);
  return NextResponse.json({ success: true });
}
```

---

## Deployment

### Vercel (Recommended)
```bash
npm run build       # Build production bundle
npx vercel          # Deploy to Vercel
```

### Static Export
```bash
# Add to next.config.js:
# output: 'export'
npm run build
# Upload the 'out/' folder to any static host
```

### Environment Checklist
- [ ] Replace demo images with your art in `public/`
- [ ] Update `lib/demoData.ts` with your pages
- [ ] Customize commission types in `CommissionForm.tsx`
- [ ] Update CSS accent colors if desired
- [ ] (Optional) Connect email to Mailchimp/ConvertKit
- [ ] (Optional) Add `NEXT_PUBLIC_SITE_URL` env variable
- [ ] Test on mobile before going live

---

## Troubleshooting

| Issue | Solution |
|-------|---------|
| Blank pages in reader | Check image paths start with `/` and files exist in `public/` |
| Parallax not moving | Verify elements have `depth > 0` in the data |
| Email gate not appearing | Clear `localStorage` (`living-canvas-store` key) to reset |
| Artist Vision already unlocked | Clear `localStorage` or use incognito mode |
| Images not loading | Ensure images are in `public/` folder, not `src/` |
| Build errors | Run `npm run typecheck` to find TypeScript issues |
| Styles look wrong | Confirm `canvas.css` is imported in `app/layout.tsx` |

### Resetting All Data
```javascript
// Run in browser console
localStorage.removeItem("living-canvas-store");
localStorage.removeItem("flipbook-store");
localStorage.removeItem("commission-leads");
location.reload();
```

---

## Support

For questions or customization help, contact the developer or refer to the [Next.js docs](https://nextjs.org/docs).
