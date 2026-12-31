"""
Extracts surgically clean, pixel-aligned transparent layers (1200x1024) from the
official Mealzo transparent logo so every element animates independently with
zero bleed between M, Leaf, Flame, Hat, Fork, Spoon, Ring, and Wordmark.
"""
from collections import deque
import os
import numpy as np
from PIL import Image

SRC = r"f:\Projec\mealzo2.0\src\assets\logo\mealzo-logo-transparent.png"
OUT = r"f:\Projec\mealzo2.0\src\assets\logo\layers"
os.makedirs(OUT, exist_ok=True)

img = Image.open(SRC).convert("RGBA")
arr = np.array(img, dtype=np.float32)
h, w = arr.shape[:2]  # 1024 x 1200
yy, xx = np.mgrid[0:h, 0:w]

rgb = arr[:, :, :3]
r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
alpha = arr[:, :, 3]
cmax = rgb.max(axis=2)
cmin = rgb.min(axis=2)
sat = (cmax - cmin) / np.maximum(cmax, 1.0)


def bfs_component(allowed_mask, seed_yx, box=None):
    """4/8-connected flood fill inside allowed_mask starting from seed_yx (or nearest True pixel)."""
    sy, sx = seed_yx
    if box is not None:
        y0, y1, x0, x1 = box
    else:
        y0, y1, x0, x1 = 0, h, 0, w
    sub = allowed_mask[y0:y1, x0:x1]
    sh, sw = sub.shape
    out = np.zeros_like(allowed_mask, dtype=bool)
    cy, cx = sy - y0, sx - x0
    if not sub[cy, cx]:
        # find closest True pixel to seed
        pts = np.argwhere(sub)
        if len(pts) == 0:
            return out
        d2 = (pts[:, 0] - cy) ** 2 + (pts[:, 1] - cx) ** 2
        cy, cx = pts[int(np.argmin(d2))]
    vis = np.zeros((sh, sw), dtype=bool)
    q = deque([(int(cy), int(cx))])
    vis[cy, cx] = True
    while q:
        py, px = q.popleft()
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                if dy == 0 and dx == 0:
                    continue
                ny, nx = py + dy, px + dx
                if 0 <= ny < sh and 0 <= nx < sw and not vis[ny, nx] and sub[ny, nx]:
                    vis[ny, nx] = True
                    q.append((ny, nx))
    out[y0:y1, x0:x1] = vis
    return out


def dilate(mask, radius=2):
    res = mask.copy()
    r2 = radius * radius
    for dy in range(-radius, radius + 1):
        for dx in range(-radius, radius + 1):
            if dx * dx + dy * dy <= r2:
                res |= np.roll(np.roll(mask, dy, axis=0), dx, axis=1)
    return res


def save_layer(name, mask_float):
    m = np.clip(mask_float, 0.0, 1.0)
    out = arr.copy()
    new_alpha = alpha * m
    out[:, :, 3] = new_alpha
    # Clear hidden RGB underneath transparent pixels so PNG compresses to ~10-40 KB instead of 760 KB
    out[new_alpha < 1.5] = 0.0
    Image.fromarray(out.astype(np.uint8), mode="RGBA").save(
        os.path.join(OUT, f"{name}.png"), "PNG", optimize=True
    )
    print(f"Saved {name}.png (pixels: {int((new_alpha > 20).sum())})")


# 1. Wordmark ("Mealzo") & Subtext ("FOODS & BEVERAGES")
m_mealzo = ((yy >= 576) & (yy < 915)).astype(np.float32)
m_subtext = (yy >= 915).astype(np.float32)
save_layer("layer-mealzo", m_mealzo)
save_layer("layer-subtext", m_subtext)

emblem_zone = yy < 576

# 2. Chef Hat: connected neutral-white island at center top (seed 150, 604)
is_neutral = sat < 0.24
hat_allowed = (xx >= 518) & (xx <= 692) & (yy >= 92) & (yy <= 232) & (alpha > 8) & is_neutral
hat_island = bfs_component(hat_allowed, (150, 604), (90, 235, 515, 695))
# Expand by 2px within anti-aliased hat alpha edge (excluding gold M/ring pixels)
hat_aa = dilate(hat_island, 2) & (xx >= 518) & (xx <= 692) & (yy >= 92) & (yy <= 232) & (sat < 0.26)
m_hat = hat_aa.astype(np.float32)
save_layer("layer-hat", m_hat)

# 3. Orange Flame: single connected orange/warm island centered at (472, 610)
flame_allowed = (xx >= 555) & (xx <= 675) & (yy >= 402) & (yy <= 536) & (alpha > 6) & ((r - g) > 12) & ((r - b) > 35)
flame_island = bfs_component(flame_allowed, (472, 610), (400, 538, 554, 676))
flame_aa = dilate(flame_island, 2) & (xx >= 555) & (xx <= 675) & (yy >= 404) & (yy <= 536) & (~((xx < 582) & (yy < 436)))
m_flame = flame_aa.astype(np.float32)
save_layer("layer-flame", m_flame)

# 4. Green Leaf inside M: connected green core seeded at (358, 606), plus internal gold midrib & stem tail
leaf_green_allowed = (xx >= 554) & (xx <= 674) & (yy >= 302) & (yy <= 434) & (alpha > 15) & (g >= r - 6) & (g > b + 12)
leaf_island = bfs_component(leaf_green_allowed, (358, 606), (300, 436, 552, 676))
# Close the narrow midrib vein inside the leaf using morphological closing (dilate 5 then erode 4)
leaf_dil5 = dilate(leaf_island, 5)
# Erode 3 by checking pixels whose neighborhood is completely inside leaf_dil5
leaf_closed = leaf_dil5.copy()
for dy in range(-3, 4):
    for dx in range(-3, 4):
        if dx * dx + dy * dy <= 10:
            leaf_closed &= np.roll(np.roll(leaf_dil5, dy, axis=0), dx, axis=1)
# Capture leaf stem tail at bottom-left of leaf (connected component inside small stem box around x=560..586, y=382..442)
stem_box = (xx >= 554) & (xx <= 586) & (yy >= 380) & (yy <= 442) & (alpha > 12) & (m_flame == 0)
# Keep only stem pixels that aren't part of M's left foot (x < 556) or right foot
stem_island = bfs_component(stem_box & (~((xx >= 580) & (yy < 395))), (420, 566), (378, 444, 552, 588))
leaf_aa = (dilate(leaf_island | leaf_closed, 2) | dilate(stem_island, 1)) & (xx >= 552) & (xx <= 672) & (yy >= 302) & (yy <= 442) & (m_flame == 0)
m_leaf = leaf_aa.astype(np.float32)
save_layer("layer-leaf", m_leaf)

# 5. Central Gold M: connected gold M island seeded at left pillar (310, 495)
m_zone = (xx >= 440) & (xx <= 766) & (yy >= 184) & (yy <= 426) & (alpha > 8)
m_allowed = m_zone & (m_hat == 0) & (m_leaf == 0) & (m_flame == 0)
# Exclude outer circle ring corners that touch edges of m_zone
m_left_ring_cut = (xx < 458) & ((yy < 205) | (yy > 380))
m_top_ring_cut = ((yy < 200) & ((xx < 458) | (xx > 748))) | ((yy > 406) & (xx > 748))
m_allowed &= (~m_left_ring_cut) & (~m_top_ring_cut)
m_island = bfs_component(m_allowed, (310, 495), (184, 428, 440, 768))
m_m = (dilate(m_island, 1) & m_zone & (m_hat == 0) & (m_leaf == 0) & (m_flame == 0) & (~m_left_ring_cut) & (~m_top_ring_cut)).astype(np.float32)
save_layer("layer-m", m_m)

# Outer ring + utensils zone = emblem_zone strictly OUTSIDE the M/Hat/Leaf/Flame core
core_used = np.clip(m_hat + m_leaf + m_flame + m_m, 0.0, 1.0)
outer_zone = emblem_zone.astype(np.float32) * (1.0 - core_used)

# 6. Fork (top-right head & tines): strictly x >= 710, y <= 275, outside M!
fork_soft = (
    np.clip(((xx + 0.45 * yy) - 792.0) / 10.0, 0.0, 1.0)
    * ((yy <= 275) & (xx >= 710)).astype(np.float32)
    * outer_zone
)
save_layer("layer-fork", fork_soft)

# 7. Spoon (bottom-right bowl & handle): strictly x >= 700, y >= 325, outside M!
spoon_soft = (
    np.clip(((xx - 0.32 * yy) - 575.0) / 10.0, 0.0, 1.0)
    * ((yy >= 325) & (xx >= 700)).astype(np.float32)
    * outer_zone
)
save_layer("layer-spoon", spoon_soft)

# 8. Circular Gold Emblem Ring: strictly outer ring components (outside central core circle radius >= 155 from (612, 330))
ring_raw = outer_zone * (1.0 - fork_soft) * (1.0 - spoon_soft)
# Clean out any stray 1px core flecks near hat/leaf/flame inside the inner M cavity
core_clear = ((xx >= 475) & (xx <= 725) & (yy >= 165) & (yy <= 525)) & ~((yy < 195) & (xx > 660))
m_ring = np.clip(ring_raw * (~core_clear).astype(np.float32), 0.0, 1.0)
save_layer("layer-ring", m_ring)
