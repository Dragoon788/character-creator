# Wee Maker

A browser-based homage to Nintendo's **Mii Maker / Wii avatar editor**, rebuilt from scratch with **Next.js**, **React Three Fiber**, and **Firebase**. Pick a head, swap hair, nudge the eyes around, recolor a shirt, name your creation, and save it to a shared archive — all in real time against a single rigged 3D model.

<img width="858" height="484" alt="image" src="https://github.com/user-attachments/assets/357ea5a6-9927-4738-aedc-25485a797028" />

> Fan project for learning purposes. All original Mii assets belong to Nintendo (see [Asset Credits](#asset-credits)).

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
  - [Frontend](#frontend)
  - [3D Rendering Pipeline](#3d-rendering-pipeline)
  - [Backend & Data](#backend--data)
- [Data Model](#data-model)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Design Notes](#design-notes)
- [Development Journey](#development-journey)
- [Known Limitations & Roadmap](#known-limitations--roadmap)
- [Asset Credits](#asset-credits)

---

## Overview

Wee Maker is a single-page avatar customizer. The user is presented with one 3D character and a panel of customization tools organized by category (Head, Hair, Body, Eyes, Nose, Mouth). Selecting an asset hot-swaps the relevant mesh on a shared skeleton without rebuilding the rest of the model; selecting a color overrides the material tint live; the face-position controls move individual bones so features can be placed by hand. When the user is happy, a confirmation dialog captures a name and a note and writes the full character definition to a public Firestore collection.

The project was built as a portfolio piece to go deep on three things at once: real-time 3D in the browser, a component architecture that stays maintainable as state grows, and a full deploy pipeline on Firebase's free tier.

**Live:** deployed [here](https://francisvelasco.tech/) via Firebase App Hosting (project `wee-maker`).

---

## Features

- **Real-time 3D avatar** rendered with React Three Fiber, with an idle "look around" animation and orbit controls locked to horizontal rotation.
- **Six customization categories** — Head, Hair, Body, Eyes, Nose, Mouth — each backed by its own asset set.
- **Hot-swappable meshes** — changing an asset re-binds a single mesh to the shared armature instead of reloading the whole character.
- **Live color editing** for skin, hair, shirt, and pants, driven by per-category color palettes stored in the database.
- **Bone-level face positioning** — move the eyes, nose, and mouth with on-screen controls; per-head offset tables keep hair and mouth aligned across different head shapes.
- **Windowed category carousel** with chevron paging so the toolbar stays compact.
- **Save to archive** — name your character, leave a message, and persist the full definition to Firestore.
- **2000s Nintendo aesthetic** — gradient UI, the New Rodin system font, and period-appropriate menu/hover/confirm sound effects.
- **Responsive layout** with dedicated mobile and desktop arrangements.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, React 19) |
| Language | TypeScript |
| 3D | Three.js, `@react-three/fiber`, `@react-three/drei` |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Audio | `use-sound` |
| Icons | `lucide-react` |
| Database | Cloud Firestore (named database: `web-portfolio`) |
| Asset storage | Firebase Cloud Storage |
| Hosting | Firebase App Hosting |
| Asset authoring | Blender (model cleanup, rigging, GLB export) |

---

## Architecture

### Frontend

The UI follows an **atomic-style component hierarchy** under [src/app/components/](src/app/components/):

- **molecules** — leaf controls: [assetButton](src/app/components/molecules/assetButton.tsx), [categoryButton](src/app/components/molecules/categoryButton.tsx), [colorButton](src/app/components/molecules/colorButton.tsx), [controlButton](src/app/components/molecules/controlButton.tsx), [incrementOrder](src/app/components/molecules/incrementOrder.tsx)
- **organisms** — carousels and selectors that map data to molecules: [assetCarousel](src/app/components/organisms/assetCarousel.tsx), [categoryCarousel](src/app/components/organisms/categoryCarousel.tsx), [colorSelector](src/app/components/organisms/colorSelector.tsx), [controls](src/app/components/organisms/controls.tsx)
- **composition** — [weeMaker](src/app/components/weeMaker.tsx) is the top-level container that fetches data and lays out [faceMods](src/app/components/faceMods.tsx) (the tool panel) alongside the 3D scene; [dialogueBox](src/app/components/dialogueBox.tsx) handles the save flow.

**State is split across three React contexts** ([src/app/contexts/](src/app/contexts/)):

| Context | Responsibility |
|---|---|
| [modelContext](src/app/contexts/modelContext.tsx) | The selected mesh for every body part, the current facial-feature positions, and a `currAssets` map used for button highlighting. Multiple `useState` values live in one provider so changing one part doesn't force the others to re-render. |
| [categoryContext](src/app/contexts/categoryContext.tsx) | The active category and the `[min, max]` bounds of the visible category window. |
| [colorContext](src/app/contexts/colorContext.tsx) | The active color per material slot (skin / hair / shirt / pants) and the palette list for the current category. |

Data fetching happens once in `weeMaker`, which pulls all assets, categories, and colors from Firestore in parallel and then derives the visible slice with `useMemo` as the category changes. The 3D scene is a **`next/dynamic` import with `ssr: false`** so Three.js never runs on the server.

A common pattern throughout the control components: a **`Record<category, setter>` lookup** maps a category string to the right context setter, avoiding large `if/else` trees when one button needs to act on any body part.

### 3D Rendering Pipeline

The character is not one static model — it's assembled at runtime:

1. **Shared armature.** [updatedArmature.glb](public/models/userModels/) provides one skeleton plus the idle animation. Every body part is bound to *this* skeleton, so parts move together and the animation drives all of them.
2. **Per-category atlas files.** All variants of a part are packed into a single GLB — `allHead.glb`, `allHair.glb`, `allBodies.glb`, `allNose.glb`, `allMouth.glb`, `allLEye.glb`, `allREye.glb`. The [Asset](src/app/components/weeModel/Asset.tsx) component pulls just the requested node out of the atlas by name and re-skins it onto the shared skeleton.
3. **Progressive loading.** [Avatar](src/app/components/weeModel/Avatar.tsx) starts from a lightweight `defaultModel.glb`, then preloads and swaps in the full atlas for a category the first time the user touches the model.
4. **Bone-driven face placement.** [poseSkeleton](src/app/components/weeModel/poseSkeleton.tsx) is a headless component that writes directly to named bones (`eyeL`, `eyeR`, `mouth`, `nose`, `hair`). It also holds per-head offset tables so hair and mouth stay aligned when the head shape changes.
5. **Material-name color override.** Colors aren't baked in. [Asset](src/app/components/weeModel/Asset.tsx) inspects each mesh's Blender material name (`mii skin`, `mii hair`, `mii shirt`, `mii pants`, `mii special`) and applies the matching context color via `material-color`, leaving everything else untouched.
6. **Scene setup.** [ThreeScene](src/app/components/weeModel/ThreeScene.tsx) configures the camera, a key `directionalLight` with soft shadows, ambient fill, fog, and orbit controls constrained to a single rotation axis.

### Backend & Data

Firebase was chosen for a free, all-in-one backend:

- **Cloud Firestore** stores the customization *catalog* (asset definitions, category metadata, color palettes) and the *archive* of saved characters. The data is small, non-relational, and read-heavy, so Firestore was preferred over Data Connect/PostgreSQL or the Realtime Database.
- **Cloud Storage** holds the 3D model and texture assets.
- **App Hosting** serves the Next.js app. Public Firebase config is committed in [apphosting.yaml](apphosting.yaml); the client reads it through `NEXT_PUBLIC_*` env vars in [firebase/clientApp.ts](firebase/clientApp.ts).

Saved characters are persisted as a **plain attribute document** (selected node names + positions + colors), not as an exported GLB. This keeps writes tiny and lets the model be reconstructed from the same atlas files the editor already loads.

---

## Data Model

**Firestore database:** `web-portfolio`

| Collection | Shape | Purpose |
|---|---|---|
| `CustomizationAssets` | `{ displayName, group, nodeName }` | One document per selectable part. `group` is the category; `nodeName` is the mesh node inside the atlas GLB. |
| `CustomizationGroups` | `{ Name, Position, categoryImage }` | Category definitions. `Position` drives ordering and the windowed carousel. |
| `CustomizationColors` | `{ group, colorList: string[] }` | Color palette for a category, as an array of CSS color strings. |
| `ModelArchive` | `{ glbName, glbMessage, model: {...}, color: {...} }` | A saved character: its name, the user's note, all selected nodes + facial positions, and all four material colors. |

---

## Project Structure

```
character-creator/
├── public/
│   ├── models/
│   │   ├── userModels/        # runtime atlas GLBs + shared armature
│   │   └── <Part>/            # source model rips per body part
│   ├── textures/              # asset thumbnails + category icons
│   ├── sounds/                # UI sound effects (.wav)
│   └── bg-image*.png
├── firebase/
│   └── clientApp.ts           # Firebase init (Firestore + Storage)
├── src/app/
│   ├── components/
│   │   ├── molecules/         # leaf buttons
│   │   ├── organisms/         # carousels / selectors
│   │   ├── weeModel/          # all Three.js / R3F code
│   │   ├── weeMaker.tsx       # top-level container + data fetch
│   │   ├── faceMods.tsx       # customization panel layout
│   │   └── dialogueBox.tsx    # save-to-archive modal
│   ├── contexts/              # model / category / color state
│   ├── fonts/                 # New Rodin (Wii system font)
│   ├── layout.tsx             # context providers + root layout
│   └── page.tsx
├── apphosting.yaml            # Firebase App Hosting config
└── DEVLOG.md                  # day-by-day build log
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- A Firebase project with Firestore and Cloud Storage enabled

### 1. Install

```bash
npm install
```

### 2. Configure environment

Create `.env.local` in the project root:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

> The Firestore instance is opened by name (`web-portfolio`) in [firebase/clientApp.ts](firebase/clientApp.ts). Change that string if your database uses the default name.

### 3. Seed Firestore

Populate the `CustomizationAssets`, `CustomizationGroups`, and `CustomizationColors` collections following the shapes in [Data Model](#data-model). Asset `nodeName` values must match the node names inside the atlas GLBs in [public/models/userModels/](public/models/userModels/).

### 4. Run

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

---

## Deployment

The app deploys through **Firebase App Hosting**, which builds the Next.js project directly from the repo. Public runtime config lives in [apphosting.yaml](apphosting.yaml). Model and texture assets are uploaded to Cloud Storage; the catalog collections are managed in Firestore.

---

## Design Notes

The target look is the **mid-2000s Nintendo channel UI**: a violet gradient background, thick white bezels, chunky rounded buttons, and the *New Rodin* typeface Nintendo used across the Wii system menus. Interaction is backed by a small library of `.wav` sound effects — category select, asset hover, asset select, confirm, hide — layered and sequenced (e.g. a two-part select chime) to match the era's menu feel.

---

## Development Journey

Condensed from [DEVLOG.md](DEVLOG.md) (July–September 2025):

- **Model wrangling was the hard part.** The Mii assets were ripped from various sources in mismatched formats and had to be run through converters, then cleaned up in Blender — a first-time tool for this project. Flipped normals made the hair invisible from the front; bodies rendered too dark; scale, rotation, and pivot points all needed fixing. Two-plus full days went into getting the models presentable.
- **Settling the 3D approach.** Early versions loaded every part as a separate file. That evolved into the current design: one shared armature, per-category atlas GLBs, meshes re-skinned by node name, and facial features positioned by moving bones rather than editing geometry.
- **The Firestore "channel listener" bug.** For hours the console threw listener warnings against an apparently perfect config. The cause turned out to be a renamed database — the client was still pointed at the old name. Fixed in ten minutes once identified; a good lesson in checking assumptions before rewriting working code.
- **State design.** Consolidating every body part into one `modelContext` provider (rather than a dozen near-identical contexts) kept re-renders localized. The `Record<category, setter>` pattern that fell out of this removed a lot of branching from the button components.
- **Scope discipline.** A planned Django + GraphQL backend was dropped in favor of Firebase. Saving characters as attribute documents was chosen over exporting GLBs. A "Wii Plaza" room where saved characters mingle was deferred. The devlog is candid about motivation dips and the cost of "heads-down" sprints that skipped cleanup — several entries are about deliberately slowing down to refactor.

---

## Known Limitations & Roadmap

- [ ] Body mesh normals are still flipped on the male/female bodies.
- [ ] Facial-feature planes can occasionally clip in front of other features at some angles.
- [ ] Eyebrows are not yet implemented.
- [ ] No gallery/browse view for saved characters — the "Wii Plaza" idea (a room where archived characters interact) is still on the wishlist.
- [ ] Asset highlighting keys off node names/offsets rather than document IDs in a few places.
- [ ] Custom-authored models to replace the ripped assets.
- [ ] Wii-cursor mouse pointer and background music.

---

## Asset Credits

3D models and textures are ripped Mii assets sourced from The Spriters Resource and The Models Resource. **All rights to the original Mii designs and assets belong to Nintendo.** This is a non-commercial fan project built for learning.

- [Body](https://models.spriters-resource.com/wii/miichannel/asset/348210/)
- [Heads](https://models.spriters-resource.com/wii/miichannel/asset/354342/)
- [Hair](https://models.spriters-resource.com/wii/miichannel/asset/354343/)
- [Beard](https://models.spriters-resource.com/wii/miichannel/asset/354344/)
- [Nose](https://models.spriters-resource.com/wii/miichannel/asset/354345/)
- [Body Parts](https://www.spriters-resource.com/wii/miichannel/asset/64626/)
- [Eyes](https://www.spriters-resource.com/wii_u/systembios/asset/149203/)
- [Mouth](https://www.spriters-resource.com/wii_u/systembios/asset/149208/)
