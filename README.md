# Meshy Template Module — Lightweight Demo

A vanilla HTML/CSS/JS prototype for the Meshy "Workflow / Template" feature module, built to express **information structure and key interactions** rather than UI polish or real generation.

## Run

```bash
cd meshy_template_project
python3 -m http.server 5188
```

Open http://localhost:5188 in any modern browser.

> No build step. No dependencies. Just three files: `index.html`, `style.css`, `script.js`.

## Scope Implemented

### 0. Top navigation
- New **Template** tab sits between **Community** and **API ▾** as a permanent entry point.
- Active tab syncs automatically with the current view (Community ↔ home, Template ↔ templates page, Workspace ↔ workspace view).

### 1. Homepage Template module (above Community Spotlight)
- Title row: **Template** + Filter button + collapsible search (with suggested-keyword chips)
- Major-tab: **Game / 3D Printing** (filters cards live)
- Style sub-tabs: **All / Low Poly / Stylized / Realistic / Voxel / Sci-Fi / Cyberpunk** (live filter)
- 1 row of template cards, each with 4 metrics (❤️ ✨ 😂 🎁) — same shape as Community Spotlight
- **Hover overlay** on cards: lower half of the card shows _"Use this template to generate your own model"_ with two CTAs — **Single** and **Batch**
- **View More →** jumps to the dedicated Templates page
- Existing **Community Spotlight** row mocked underneath for visual context

### 2. Dedicated Templates page (`View More`)
- Full grid of **30 mock templates** spanning all 5 styles, both Game and 3D-Printing platforms
- Same filter / search / tab layout as the homepage module, no `View More` here per spec

### 3. Generation modal (Single + Batch)
- Modal sits over a darkened backdrop but **doesn't fill the whole screen** — the Templates list remains visible at the edges, lowering the cost of switching between options (per spec)
- Tab switch: **Single Generation** ↔ **Batch Generation**
- Left column: persistent **template preview** with style / platform / polycount / PBR tags + "Inherited from template" callout
- Right column form:
  - **Prompt** (required, validated)
  - **Reference image** (optional) with hover **info tooltip** explaining: _shape only is borrowed; texture / style / parameters still follow the template_
  - **More settings** collapsible — Image Enhancement, Polycount, AI Model, Symmetry, Lighting (all interactive pills)
  - **One-click platform format**: Default · Roblox-ready · Unity-ready (with hover tooltip explaining the auto-adjustment)

### 4. Batch Generation
- Defaults to **2 asset cards** (matches spec)
- Each asset card has its own Prompt + Reference + collapsible per-asset settings
- **+ Add asset** to grow the batch
- **📥 Bulk upload** opens a sub-modal with two paths:
  - **Upload Feishu Doc** (link to template doc — alert stub)
  - **Upload Excel File** (download template — alert stub)
  - Either choice imports a 5-prompt mock batch and re-renders the asset list (interaction-only, no real parser)
- Footer cost pill updates dynamically based on asset count

### 5. Workspace (post-Generate) — full-page, mimics meshy.ai
After clicking **Generate**, the user lands on the actual **Meshy workspace layout** (not a small modal). The layout swaps based on the originating mode:

**Single mode:**
- Left icon rail: Assets / **Image** (active) / Model / Print / Animate / Vote Model
- Config panel: image preview thumbnail (template-themed), `#ImagineMeshy` tag, Model Type segmented (Standard / Low Poly), AI Model selector (Meshy 6), toggles for Image Enhancement / Multi-view / Pose, A-Pose/T-Pose/Custom segmented, License (CC BY 4.0 / Private), bottom shows `1 min · 🪙 20` + green-pink **Generate** button (visual only — already in flight)
- 3D viewport: perspective grid stage with reuse-prompt and like/dislike footer
- Right gallery: search + Upload, filter row, **first card is the actively generating one** (highlighted, animated spinner + percentage that ticks up). Other cards show prior generations and `EXAMPLE`-tagged samples.

**Batch mode:**
- Same rail / canvas / gallery, with config panel adapted:
  - Bulk preview row: 3 input thumbnails → arrow → 3 result thumbnails, with **`💡 Bulk generate multiple 3D models`** label
  - **Images (N/10)** grid showing all uploaded thumbnails + an **＋** upload tile + **🗑 Clear All**
  - Pose row uses None / A-Pose / T-Pose
  - Bottom shows `🪙 20 x N = total` and **Batch Generate** button
- A **`✓ Task created successfully`** toast slides in at top of the viewport for ~3s (matches Meshy's actual UX).
- Right gallery shows **two simultaneously loading cards** (the first one highlighted) — when each finishes, it swaps to a completed thumbnail.

> Generation itself is mocked — the spinner advances on a timer rather than calling a real model. Per task spec, the demo focuses on interaction & information structure, not real backend.

## Key Interaction Points (what to click in the demo)
1. Open `localhost:5188`. The Template module sits above Community Spotlight.
2. Hover any template card → the lower-half overlay slides up with **Single / Batch** CTAs.
3. Click **Single** → opens the modal with the template preview and the form. Try the **More settings** collapse and the Roblox / Unity preset buttons.
4. Hover the small **i** icon next to "Reference Image" to see the shape-vs-texture explanation tooltip.
5. Type a prompt → click **Generate** → progress modal opens.
6. Close, hover another card, click **Batch** → see the 2-asset default, click **📥 Bulk upload** → choose Feishu or Excel → 5 prompts auto-fill.
7. Click **View More →** in the Template module → jump to the dedicated 30-template page. Filter by style, switch to 3D Printing.
8. Click the search 🔍 icon → input expands with suggested chips.

## What's NOT Covered (and Why)
| Not covered | Reason |
|---|---|
| Real 3D generation | Per task spec — focus is interaction & structure, not real generation. A circular progress + stage labels stand in for the workspace runtime. |
| Backend / persistence | A demo should run with no service. Templates and metrics are inlined in `script.js`. |
| Real image / Excel / Feishu file parsing | Same as above; uploaders are interaction-only. Bulk import simulates a 5-row result. |
| Auth, user system, credit billing | Out of scope for a feature-module demo. The credit pill is decorative. |
| Pixel-perfect Meshy visual identity | Per task spec, UI polish is explicitly de-prioritized. The dark theme + `#c5f955` button color follow the design tokens you specified; layout matches the wireframes but is not a Figma-grade clone. |
| Template **creation / publishing** flow | The spec for this round centers on **template consumption** (single/batch generation). Creation (who authors templates, how they package params) is the natural next iteration. |

## File Map
```
meshy_template_project/
├─ index.html      # SPA shell: home view, templates page, modal, workspace, bulk modal
├─ style.css       # Dark theme tokens, accent #c5f955, layout, hover states, animations
├─ script.js       # 30 mock templates, routing, filters, modal, batch logic, workspace tick
└─ README.md
```
