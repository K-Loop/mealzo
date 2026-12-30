# Mealzo Photography & Sequence Asset Guide

During initial build, Antigravity's `generate_image` service returned `RESOURCE_EXHAUSTED (HTTP 429)`.
Cohesive 3D-lit dark-luxury architectural WebP plates and a 60-frame (desktop) / 24-frame (mobile) progression sequence have been generated in place so every image and canvas sequence renders cleanly with zero broken assets.

Once image-generation quota resets, you can drop photorealistic food & venue photography directly into these exact paths (matching dimensions / aspect ratios) with **zero code changes**:

## Section Photography (`src/assets/images/`)
- `hero-buffet.webp` (16:9 widescreen — luxury corporate buffet Hero)
- `hero-mobile.webp` (2:3 or 9:16 portrait — mobile Hero composition)
- `services/daily-meals.webp` (4:3 — corporate lunch boxes & office meal setups)
- `services/catering.webp` (4:3 — grand corporate event catering buffet)
- `services/snacks-beverages.webp` (4:3 — artisanal tea, coffee & bakery boxes)
- `services/bulk-orders.webp` (4:3 — commercial culinary kitchen & bulk distribution)
- `services/multi-vendor.webp` (4:3 — South Indian, North Indian, Continental & Asian spread)
- `workflow/step-01.webp` .. `workflow/step-05.webp` (16:9 — 5-step journey visuals)
- `industries/it-parks.webp`, `tech-campuses.webp`, `coworking.webp`, `hospitals.webp`, `events.webp` (4:5 portrait panels)
- `partnership/organizations.webp`, `partnership/partners.webp` (3:2 conversion panels)

## Scroll Sequence (`public/sequences/`)
- `public/sequences/desktop/frame_001.webp` through `frame_060.webp` (1280×720)
- `public/sequences/mobile/frame_001.webp` through `frame_024.webp` (720×960)
