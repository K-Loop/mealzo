"""
Generates smooth, 3D-shaded luxury chiaroscuro architectural hospitality plates
and a continuous 60-frame (desktop) / 24-frame (mobile) scroll sequence in WebP.
Zero 2D vector outlines — uses continuous surface normals, Fresnel gold specular
highlights, soft contact shadows, volumetric spotlights, and shallow-DoF bokeh.
"""
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = r"f:\Projec\mealzo2.0"
IMG_DIR = os.path.join(ROOT, "src", "assets", "images")
SEQ_DESKTOP = os.path.join(ROOT, "public", "sequences", "desktop")
SEQ_MOBILE = os.path.join(ROOT, "public", "sequences", "mobile")

OBSIDIAN = np.array([15.0, 17.0, 16.0], dtype=np.float32)
EMERALD = np.array([10.0, 48.0, 39.0], dtype=np.float32)
GOLD = np.array([204.0, 166.0, 94.0], dtype=np.float32)
CHAMPAGNE = np.array([236.0, 218.0, 176.0], dtype=np.float32)
FLAME = np.array([232.0, 117.0, 37.0], dtype=np.float32)


def render_luxury_scene(w, h, items, table_y=0.60, spot_x=0.52, spot_y=0.22,
                        exposure=1.0, emerald_strength=0.85, bokeh_seed=10, bokeh_count=20):
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    nx = xx / max(w - 1, 1)
    ny = yy / max(h - 1, 1)
    aspect = w / max(h, 1)

    # 1. Architectural deep charcoal/emerald studio backdrop with fluted columns & volumetric cone
    img = np.zeros((h, w, 3), dtype=np.float32) + OBSIDIAN[None, None, :]

    # Volumetric overhead chandelier cone
    dx = (nx - spot_x) * aspect
    dy = ny - spot_y
    cone_angle = np.abs(dx) / np.maximum(dy + 0.35, 0.12)
    cone = np.exp(-(cone_angle ** 2) * 1.6) * np.exp(-np.maximum(0.0, dy) * 1.1)
    img += cone[:, :, None] * (EMERALD * emerald_strength * 0.95 + GOLD * 0.18)

    # Warm secondary amber side fill
    d_warm = np.sqrt(((nx - (1.0 - spot_x * 0.4)) * aspect) ** 2 + (ny - 0.32) ** 2)
    img += np.exp(-(d_warm ** 2) * 3.8)[:, :, None] * (FLAME * 0.08 + GOLD * 0.12)

    # Subtle vertical architectural flutes in deep background
    flute = 0.5 + 0.5 * np.cos((nx - 0.5) * math.pi * 22.0)
    bg_mask = np.clip((table_y - ny + 0.06) / 0.25, 0.0, 1.0)
    img += (flute * bg_mask * np.exp(-((ny - 0.36) / 0.36) ** 2))[:, :, None] * np.array([5.5, 8.0, 7.0])

    # 2. Perspective dark walnut / obsidian banquet table surface (y >= table_y)
    t_mask = np.clip((ny - table_y) * 120.0, 0.0, 1.0)
    t_depth = np.clip((ny - table_y) / max(1.0 - table_y, 0.01), 0.0, 1.0)

    # Subtle wood/slate micro-grain & specular reflection pool
    wood_grain = 0.5 + 0.5 * np.sin(ny * 140.0 + np.sin(nx * 18.0) * 1.5)
    refl_dist = np.sqrt(((nx - spot_x) * aspect * 0.65) ** 2 + ((t_depth - 0.28) * 1.6) ** 2)
    table_spec = np.exp(-(refl_dist ** 2) * 4.5)

    table_col = (
        np.array([17.0, 18.0, 17.0])[None, None, :]
        + wood_grain[:, :, None] * np.array([3.5, 3.0, 2.2])
        + table_spec[:, :, None] * (GOLD * 0.24 + EMERALD * 0.18)
    )
    # Distance falloff on foreground edge
    table_col *= (1.0 - 0.35 * (t_depth[:, :, None] ** 1.6))

    # Soft brushed gold horizon rim line
    horizon_glow = np.exp(-(((ny - table_y) * 260.0) ** 2))
    img = img * (1.0 - t_mask[:, :, None]) + table_col * t_mask[:, :, None]
    img += horizon_glow[:, :, None] * (GOLD * 0.42)

    # 3. 3D-Shaded Vessels (continuous normal-mapped Blinn-Phong + Fresnel)
    light_dir = np.array([spot_x - 0.5, -0.75, 0.62], dtype=np.float32)
    light_dir /= np.linalg.norm(light_dir)
    view_dir = np.array([0.0, 0.25, 0.96], dtype=np.float32)
    half_vec = light_dir + view_dir
    half_vec /= np.linalg.norm(half_vec)

    for v in sorted(items, key=lambda x: x["y"]):
        alpha_v = float(np.clip(v.get("alpha", 1.0), 0.0, 1.0))
        if alpha_v <= 0.01:
            continue
        cx, cy = v["x"], v["y"]
        rx, ry = v["rx"], v["ry"]
        kind = v.get("kind", "cloche")

        # Soft table contact shadow
        sd = (((nx - cx) / max(rx * 1.25, 1e-4)) ** 2 + ((ny - (cy + ry * 0.28)) / max(ry * 0.65, 1e-4)) ** 2)
        shadow = np.exp(-sd * 1.9) * 0.68 * alpha_v
        img *= (1.0 - shadow[:, :, None])

        if kind == "cloche":
            # Smooth 3D metallic dome hemisphere
            dx_n = (nx - cx) / max(rx, 1e-4)
            dy_n = (ny - cy) / max(ry * 1.45, 1e-4)
            r2 = dx_n ** 2 + dy_n ** 2
            dome_mask = np.clip((1.0 - r2) * 18.0, 0.0, 1.0) * np.clip((0.12 - dy_n) * 28.0, 0.0, 1.0)
            nz = np.sqrt(np.maximum(0.0, 1.0 - np.minimum(r2, 0.999)))
            n_dot_l = np.maximum(0.0, dx_n * light_dir[0] + dy_n * light_dir[1] + nz * light_dir[2])
            n_dot_h = np.maximum(0.0, dx_n * half_vec[0] + dy_n * half_vec[1] + nz * half_vec[2])
            fresnel = (1.0 - nz) ** 2.6
            spec = n_dot_h ** 28.0

            dome_col = (
                np.array([26.0, 22.0, 16.0])[None, None, :]
                + n_dot_l[:, :, None] * (GOLD * 0.72)
                + spec[:, :, None] * (CHAMPAGNE * 1.15)
                + fresnel[:, :, None] * (GOLD * 0.48)
            )
            m = (dome_mask * alpha_v)[:, :, None]
            img = img * (1.0 - m) + dome_col * m

            # Base tray rim
            tray_r2 = ((nx - cx) / max(rx * 1.14, 1e-4)) ** 2 + ((ny - (cy + ry * 0.14)) / max(ry * 0.34, 1e-4)) ** 2
            tray_ring = np.exp(-((np.sqrt(np.maximum(tray_r2, 1e-6)) - 0.96) ** 2) * 240.0)
            img += (tray_ring * alpha_v)[:, :, None] * (CHAMPAGNE * 0.75)

            # Finial knob sphere
            kx, ky = cx, cy - ry * 1.48
            kr2 = ((nx - kx) * aspect / max(rx * 0.14 * aspect, 1e-4)) ** 2 + ((ny - ky) / max(rx * 0.14 * aspect, 1e-4)) ** 2
            kmask = np.clip((1.0 - kr2) * 12.0, 0.0, 1.0) * alpha_v
            img = img * (1.0 - kmask[:, :, None]) + CHAMPAGNE[None, None, :] * 0.92 * kmask[:, :, None]

        else:
            # Smooth 3D ceramic / gold-rimmed serving platter with culinary center glow
            pr2 = ((nx - cx) / max(rx, 1e-4)) ** 2 + ((ny - cy) / max(ry, 1e-4)) ** 2
            pmask = np.clip((1.0 - pr2) * 18.0, 0.0, 1.0) * alpha_v
            rim = np.exp(-((np.sqrt(np.maximum(pr2, 1e-6)) - 0.94) ** 2) * 180.0)
            well = np.exp(-pr2 * 2.8)
            core = np.exp(-pr2 * 6.5)

            p_col = (
                np.array([22.0, 26.0, 24.0])[None, None, :]
                + well[:, :, None] * (EMERALD * 0.85)
                + core[:, :, None] * (GOLD * 0.45 + FLAME * 0.25)
                + rim[:, :, None] * (CHAMPAGNE * 0.9)
            )
            img = img * (1.0 - pmask[:, :, None]) + p_col * pmask[:, :, None]

    # Exposure & vignette
    vignette = 1.0 - 0.42 * (((nx - 0.5) * 1.25) ** 2 + ((ny - 0.5) * 1.2) ** 2)
    img = np.clip(img * exposure * np.clip(vignette, 0.35, 1.0)[:, :, None], 0, 255)

    # Organic grain
    rng = np.random.default_rng(bokeh_seed)
    img = np.clip(img + rng.normal(0.0, 1.8, (h, w, 1)), 0, 255).astype(np.uint8)
    pil = Image.fromarray(img, mode="RGB").convert("RGBA")

    # Atmospheric warm bokeh orbs in background
    bokeh = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    bd = ImageDraw.Draw(bokeh)
    for i in range(bokeh_count):
        bx = rng.uniform(0.08 * w, 0.92 * w)
        by = rng.uniform(0.08 * h, table_y * h * 0.9)
        br = rng.uniform(14, 58) * min(w, h) / 720.0
        ba = int(rng.uniform(14, 44) * exposure)
        col = (232, 214, 171, ba) if i % 3 != 0 else (232, 117, 37, int(ba * 0.7))
        bd.ellipse((bx - br, by - br, bx + br, by + br), fill=col)
    bokeh = bokeh.filter(ImageFilter.GaussianBlur(radius=max(10, int(18 * min(w, h) / 720.0))))
    return Image.alpha_composite(pil, bokeh).convert("RGB")


def save_webp(pil_img, path, quality=86):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    pil_img.save(path, "WEBP", quality=quality, method=6)


def generate_all():
    plates = [
        ("hero-buffet.webp", 1600, 900, 0.50, 0.20, [
            {"x": 0.22, "y": 0.65, "rx": 0.11, "ry": 0.06, "kind": "cloche"},
            {"x": 0.50, "y": 0.63, "rx": 0.14, "ry": 0.08, "kind": "cloche"},
            {"x": 0.78, "y": 0.65, "rx": 0.11, "ry": 0.06, "kind": "cloche"},
            {"x": 0.36, "y": 0.79, "rx": 0.13, "ry": 0.055, "kind": "platter"},
            {"x": 0.64, "y": 0.79, "rx": 0.13, "ry": 0.055, "kind": "platter"},
        ]),
        ("hero-mobile.webp", 900, 1350, 0.50, 0.24, [
            {"x": 0.50, "y": 0.67, "rx": 0.26, "ry": 0.065, "kind": "cloche"},
            {"x": 0.26, "y": 0.81, "rx": 0.18, "ry": 0.045, "kind": "platter"},
            {"x": 0.74, "y": 0.81, "rx": 0.18, "ry": 0.045, "kind": "platter"},
        ]),
        ("services/daily-meals.webp", 1200, 900, 0.45, 0.24, [
            {"x": 0.33, "y": 0.68, "rx": 0.17, "ry": 0.075, "kind": "platter"},
            {"x": 0.67, "y": 0.70, "rx": 0.17, "ry": 0.075, "kind": "platter"},
            {"x": 0.50, "y": 0.84, "rx": 0.15, "ry": 0.055, "kind": "platter"},
        ]),
        ("services/catering.webp", 1200, 900, 0.52, 0.18, [
            {"x": 0.20, "y": 0.65, "rx": 0.12, "ry": 0.065, "kind": "cloche"},
            {"x": 0.50, "y": 0.63, "rx": 0.15, "ry": 0.085, "kind": "cloche"},
            {"x": 0.80, "y": 0.65, "rx": 0.12, "ry": 0.065, "kind": "cloche"},
            {"x": 0.50, "y": 0.82, "rx": 0.18, "ry": 0.06, "kind": "platter"},
        ]),
        ("services/snacks-beverages.webp", 1200, 900, 0.58, 0.22, [
            {"x": 0.36, "y": 0.71, "rx": 0.14, "ry": 0.06, "kind": "platter"},
            {"x": 0.65, "y": 0.66, "rx": 0.13, "ry": 0.07, "kind": "cloche"},
        ]),
        ("services/bulk-orders.webp", 1200, 900, 0.50, 0.20, [
            {"x": 0.24, "y": 0.64, "rx": 0.12, "ry": 0.055, "kind": "platter"},
            {"x": 0.50, "y": 0.64, "rx": 0.12, "ry": 0.055, "kind": "platter"},
            {"x": 0.76, "y": 0.64, "rx": 0.12, "ry": 0.055, "kind": "platter"},
            {"x": 0.37, "y": 0.79, "rx": 0.14, "ry": 0.06, "kind": "platter"},
            {"x": 0.63, "y": 0.79, "rx": 0.14, "ry": 0.06, "kind": "platter"},
        ]),
        ("services/multi-vendor.webp", 1200, 900, 0.48, 0.22, [
            {"x": 0.25, "y": 0.67, "rx": 0.13, "ry": 0.06, "kind": "platter"},
            {"x": 0.50, "y": 0.63, "rx": 0.14, "ry": 0.075, "kind": "cloche"},
            {"x": 0.75, "y": 0.67, "rx": 0.13, "ry": 0.06, "kind": "platter"},
            {"x": 0.50, "y": 0.82, "rx": 0.15, "ry": 0.055, "kind": "platter"},
        ]),
    ]

    for i in range(1, 6):
        plates.append((
            f"workflow/step-0{i}.webp", 960, 540, 0.34 + i * 0.07, 0.22,
            [
                {"x": 0.38, "y": 0.67, "rx": 0.14, "ry": 0.075, "kind": "cloche" if i % 2 == 0 else "platter"},
                {"x": 0.65, "y": 0.71, "rx": 0.14, "ry": 0.065, "kind": "platter"},
            ]
        ))

    for i, name in enumerate(["it-parks", "tech-campuses", "coworking", "hospitals", "events"]):
        plates.append((
            f"industries/{name}.webp", 1000, 1250, 0.40 + i * 0.05, 0.22,
            [
                {"x": 0.50, "y": 0.67, "rx": 0.24, "ry": 0.065, "kind": "cloche" if i % 2 == 0 else "platter"},
                {"x": 0.35, "y": 0.82, "rx": 0.19, "ry": 0.048, "kind": "platter"},
                {"x": 0.67, "y": 0.82, "rx": 0.17, "ry": 0.048, "kind": "platter"},
            ]
        ))

    plates.append(("partnership/organizations.webp", 1200, 800, 0.45, 0.22, [
        {"x": 0.38, "y": 0.68, "rx": 0.15, "ry": 0.065, "kind": "platter"},
        {"x": 0.66, "y": 0.70, "rx": 0.14, "ry": 0.06, "kind": "platter"},
    ]))
    plates.append(("partnership/partners.webp", 1200, 800, 0.56, 0.20, [
        {"x": 0.35, "y": 0.66, "rx": 0.14, "ry": 0.075, "kind": "cloche"},
        {"x": 0.65, "y": 0.66, "rx": 0.14, "ry": 0.075, "kind": "cloche"},
    ]))

    for idx, (rel, w, h, sx, sy, items) in enumerate(plates):
        im = render_luxury_scene(w, h, items, spot_x=sx, spot_y=sy, bokeh_seed=100 + idx)
        save_webp(im, os.path.join(IMG_DIR, rel), quality=88)
    print(f"Rendered {len(plates)} 3D-shaded editorial plates.")

    # Sequence renders
    for out_dir, count, w, h in [(SEQ_DESKTOP, 60, 1280, 720), (SEQ_MOBILE, 24, 720, 960)]:
        os.makedirs(out_dir, exist_ok=True)
        for idx in range(count):
            t = idx / max(count - 1, 1)
            zoom = 1.0 + 0.32 * math.sin((t / 0.55) * (math.pi / 2)) if t < 0.55 else 1.32 - 0.36 * ((t - 0.55) / 0.45)
            table_y = 0.64 - 0.05 * (zoom - 1.0)
            sx = 0.26 + 0.48 * t
            exposure = 0.45 + 0.55 * min(1.0, t / 0.20)

            a_platters = float(np.clip((t - 0.10) / 0.18, 0.0, 1.0))
            a_cuisines = float(np.clip((t - 0.42) / 0.20, 0.0, 1.0))
            a_buffet = float(np.clip((t - 0.66) / 0.22, 0.0, 1.0))

            def z(x, y, rx, ry):
                return (0.5 + (x - 0.5) * zoom, table_y + (y - 0.62) * zoom, rx * zoom, ry * zoom)

            items = []
            for px, py, prx, pry, kind, al in [
                (0.50, 0.68, 0.13, 0.06, "platter", a_platters),
                (0.30, 0.72, 0.11, 0.05, "platter", a_platters),
                (0.70, 0.72, 0.11, 0.05, "platter", a_platters),
                (0.39, 0.62, 0.10, 0.065, "cloche", a_cuisines),
                (0.61, 0.62, 0.10, 0.065, "cloche", a_cuisines),
                (0.16, 0.64, 0.10, 0.055, "cloche", a_buffet),
                (0.84, 0.64, 0.10, 0.055, "cloche", a_buffet),
                (0.50, 0.82, 0.14, 0.05, "platter", a_buffet),
            ]:
                zx, zy, zrx, zry = z(px, py, prx, pry)
                items.append({"x": zx, "y": zy, "rx": zrx, "ry": zry, "kind": kind, "alpha": al})

            im = render_luxury_scene(w, h, items, table_y=table_y, spot_x=sx, spot_y=0.22, exposure=exposure, emerald_strength=0.45 + 0.65 * t, bokeh_seed=500, bokeh_count=16)
            save_webp(im, os.path.join(out_dir, f"frame_{idx + 1:03d}.webp"), quality=82)
        print(f"Rendered {count} 3D sequence frames in {out_dir}.")


if __name__ == "__main__":
    generate_all()
