# -*- coding: utf-8 -*-
# Vivid illustrated category tiles — Dressingo home "الأقسام" (v3 A scenes, rendered 450x352 WebP)
import math
import numpy as np
from matplotlib.figure import Figure
from matplotlib.backends.backend_agg import FigureCanvasAgg
from matplotlib.patches import Polygon, Circle, Ellipse, FancyBboxPatch, Rectangle, Patch
from PIL import Image, ImageDraw, ImageFont


def hx(h, a=1.0):
    h = h.lstrip('#')
    return (int(h[0:2], 16) / 255.0, int(h[2:4], 16) / 255.0, int(h[4:6], 16) / 255.0, a)


class Scene:
    """Draws inside a 100 x 82 box (y down)."""
    def __init__(self, wpx, hpx, c1, c2):
        dpi = 100
        self.fig = Figure(figsize=(wpx / dpi, hpx / dpi), dpi=dpi)
        self.canvas = FigureCanvasAgg(self.fig)
        ax = self.fig.add_axes([0, 0, 1, 1])
        ax.set_xlim(0, 100); ax.set_ylim(82, 0); ax.axis('off')
        self.ax = ax
        self.k = (wpx / 100.0) * 72.0 / dpi  # points per data unit
        g = np.zeros((64, 1, 4))
        ca, cb = hx(c1), hx(c2)
        for i in range(64):
            t = i / 63.0
            g[i, 0] = [ca[j] + (cb[j] - ca[j]) * t for j in range(4)]
        ax.imshow(g, extent=(0, 100, 82, 0), aspect='auto', zorder=0, interpolation='bilinear')
        self.fig.patch.set_alpha(1)

    def poly(self, pts, fc, z=3, round_u=1.3, alpha=1.0, ec=None, lw_u=None):
        p = Polygon(pts, closed=True, facecolor=fc if isinstance(fc, str) and len(fc) == 7 and alpha == 1 else fc,
                    edgecolor=ec or (fc if isinstance(fc, str) and len(fc) == 7 else 'none'),
                    linewidth=(lw_u if lw_u is not None else round_u) * self.k, joinstyle='round',
                    zorder=z, alpha=alpha)
        if isinstance(fc, str) and alpha != 1.0:
            p.set_facecolor(hx(fc, alpha)); p.set_edgecolor(hx(fc, alpha))
        self.ax.add_patch(p)
        return p

    def circle(self, x, y, r, fc, z=3, alpha=1.0, ec=None, lw_u=0):
        p = Circle((x, y), r, facecolor=hx(fc, alpha), edgecolor=ec or 'none',
                   linewidth=lw_u * self.k, zorder=z)
        self.ax.add_patch(p)
        return p

    def ellipse(self, x, y, rx, ry, fc, z=2, alpha=1.0):
        self.ax.add_patch(Ellipse((x, y), rx * 2, ry * 2, facecolor=hx(fc, alpha), edgecolor='none', zorder=z))

    def line(self, pts, color, w_u=1.6, z=4, alpha=1.0, cap='round'):
        xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
        self.ax.plot(xs, ys, color=hx(color, alpha), linewidth=w_u * self.k, solid_capstyle=cap,
                     solid_joinstyle='round', zorder=z)

    def stripes_v(self, patch, color, gap=5.0, w_u=1.2, alpha=0.8, z=3.5):
        x = 0.0
        while x < 105:
            r = Polygon([(x, 0), (x + w_u, 0), (x + w_u, 82), (x, 82)], closed=True, facecolor=hx(color, alpha),
                        edgecolor='none', zorder=z)
            r.set_clip_path(patch)
            self.ax.add_patch(r)
            x += gap

    def stripes_h(self, patch, color, gap=5.0, w_u=1.0, alpha=0.8, z=3.5):
        y = 0.0
        while y < 85:
            r = Polygon([(0, y), (100, y), (100, y + w_u), (0, y + w_u)], closed=True, facecolor=hx(color, alpha),
                        edgecolor='none', zorder=z)
            r.set_clip_path(patch)
            self.ax.add_patch(r)
            y += gap

    def dots(self, patch, pts, r, color, alpha=0.9, z=3.6):
        for (x, y) in pts:
            c = Circle((x, y), r, facecolor=hx(color, alpha), edgecolor='none', zorder=z)
            c.set_clip_path(patch)
            self.ax.add_patch(c)

    def sparkle(self, x, y, s, color, z=6, alpha=0.95):
        pts = [(x, y - s), (x + s * .28, y - s * .28), (x + s, y), (x + s * .28, y + s * .28),
               (x, y + s), (x - s * .28, y + s * .28), (x - s, y), (x - s * .28, y - s * .28)]
        self.poly(pts, color, z=z, round_u=0.01, alpha=alpha, ec=color)

    def dot(self, x, y, r, color, z=5, alpha=0.9):
        self.circle(x, y, r, color, z=z, alpha=alpha)

    def bg_circle(self, x, y, r, color='#ffffff', alpha=0.35, z=1):
        self.circle(x, y, r, color, z=z, alpha=alpha)

    def shadow(self, x, y, rx, ry, color='#3a2a2a', alpha=0.16):
        self.ellipse(x, y, rx, ry, color, z=2, alpha=alpha)


def sc_women(S: Scene):
    S.bg_circle(50, 40, 35, '#ffffff', .38)
    S.sparkle(15, 22, 4.6, '#e98893', z=5); S.sparkle(85, 30, 3.4, '#ffffff', z=5)
    S.dot(78, 66, 2.2, '#f2b6bd'); S.dot(20, 62, 1.8, '#e98893', alpha=.6)
    S.shadow(50, 77, 27, 3)
    top = S.poly([(36, 15), (44, 12), (48, 19), (52, 19), (56, 12), (64, 15), (74, 26), (67, 35),
                  (62, 31), (62, 50), (38, 50), (38, 31), (33, 35), (26, 26)], '#fff7ef', z=3)
    S.stripes_v(top, '#f2a7ae', gap=5.2, w_u=1.5, alpha=.85)
    pt_ = [(38, 54), (62, 54), (65, 76), (54.5, 76), (50, 67), (45.5, 76), (35, 76)]
    S.poly(pt_, '#e98893', z=3)
    S.poly([(38.5, 53.5), (61.5, 53.5), (62.2, 58.5), (37.8, 58.5)], '#f6c1c6', z=4)
    S.line([(46, 14), (50, 20), (54, 14)], '#e98893', 1.6, z=5)
    S.dot(50, 26, 1.5, '#e98893'); S.dot(50, 33, 1.5, '#e98893')


def sc_men(S: Scene):
    S.bg_circle(50, 40, 35, '#ffffff', .32)
    S.sparkle(15, 24, 4.2, '#ffffff', z=5); S.dot(82, 60, 2.0, '#e0a458'); S.dot(83, 24, 1.6, '#7fa1c4')
    S.shadow(50, 75, 27, 3)
    top = S.poly([(36, 13), (44, 11), (48, 18), (52, 18), (56, 11), (64, 13), (75, 24), (68, 34),
                  (62, 30), (62, 46), (38, 46), (38, 30), (32, 34), (25, 24)], '#3f5d7d', z=3)
    S.stripes_v(top, '#7fa1c4', gap=7.0, w_u=1.0, alpha=.55)
    S.stripes_h(top, '#7fa1c4', gap=7.0, w_u=1.0, alpha=.55)
    S.line([(45, 13.5), (50, 17.5), (55, 13.5)], '#f2ead9', 1.6, z=5)
    S.poly([(38.5, 49.5), (61.5, 49.5), (65, 71), (54.5, 71), (50, 62), (45.5, 71), (35, 71)], '#e0a458', z=3)
    S.poly([(38.5, 49), (61.5, 49), (62.2, 54), (37.8, 54)], '#f7e6c4', z=4)


def sc_dress(S: Scene):
    S.bg_circle(50, 41, 35, '#ffffff', .34)
    S.sparkle(16, 26, 4.4, '#e2b25c', z=5); S.sparkle(84, 58, 3.6, '#ffffff', z=5)
    S.dot(82, 24, 1.8, '#c9613f', alpha=.55); S.dot(19, 62, 2.0, '#e2b25c', alpha=.7)
    S.shadow(50, 75, 27, 3)
    S.poly([(41, 12), (45, 9), (47, 14), (53, 14), (55, 9), (59, 12), (58, 32), (42, 32)], '#c9613f', z=3)
    skirt = S.poly([(42, 31), (58, 31), (75, 71), (25, 71)], '#d97450', z=3)
    S.stripes_v(skirt, '#c9613f', gap=9, w_u=2.2, alpha=.45)
    S.poly([(41.5, 29.5), (58.5, 29.5), (59, 35), (41, 35)], '#e2b25c', z=4)
    S.circle(50, 32.2, 2.0, '#fff3d6', z=5)


def sc_robe(S: Scene):
    S.bg_circle(50, 42, 33, '#8d82c4', .38)
    S.circle(21, 19, 8.5, '#f6df9d', z=4)
    S.circle(25, 16.5, 7.4, '#3a3566', z=4)
    S.sparkle(80, 18, 3.6, '#f6df9d', z=5); S.sparkle(86, 44, 2.6, '#ffffff', z=5)
    S.dot(76, 66, 1.7, '#f6df9d'); S.dot(23, 54, 1.6, '#ffffff', alpha=.8)
    S.shadow(50, 76, 26, 3, '#150f2a', .28)
    robe = S.poly([(36, 18), (44, 14), (50, 25), (56, 14), (64, 18), (73, 32), (64, 39), (62, 74),
                   (38, 74), (36, 39), (27, 32)], '#f4e7d3', z=3)
    S.line([(44, 14), (50, 26), (56, 14)], '#d4a85a', 1.8, z=5)
    S.poly([(36.5, 41), (63.5, 41), (63.8, 47), (36.2, 47)], '#d4a85a', z=4)
    S.line([(50, 44), (47, 41), (47, 47), (50, 44)], '#b98c3f', 1.3, z=5)
    S.line([(50, 44), (53, 41), (53, 47), (50, 44)], '#b98c3f', 1.3, z=5)
    S.poly([(40, 54), (45, 54), (45, 61), (40, 61)], '#e6d3b3', z=4)
    S.poly([(55, 54), (60, 54), (60, 61), (55, 61)], '#e6d3b3', z=4)


def sc_satin(S: Scene):
    S.bg_circle(50, 41, 35, '#ffffff', .36)
    S.sparkle(16, 24, 4.0, '#ffffff', z=5); S.dot(82, 26, 1.9, '#2f7d5c', alpha=.5); S.dot(80, 62, 2.2, '#7fc3a4')
    S.shadow(50, 74, 26, 3)
    S.line([(42, 11), (43.5, 20)], '#2f7d5c', 1.8, z=5); S.line([(58, 11), (56.5, 20)], '#2f7d5c', 1.8, z=5)
    cami = S.poly([(43, 20), (47.5, 24), (52.5, 24), (57, 20), (60, 43), (40, 43)], '#2f7d5c', z=3)
    hl = S.poly([(45, 23), (48, 23), (46.5, 42), (43.5, 42)], '#7fc3a4', z=4)
    S.poly([(40, 41.5), (60, 41.5), (60.6, 46), (39.4, 46)], '#e9f5ec', z=4)
    S.poly([(40, 50), (60, 50), (62, 69), (53, 69), (50, 61), (47, 69), (38, 69)], '#2f7d5c', z=3)
    S.poly([(40, 49.5), (60, 49.5), (60.5, 54), (39.5, 54)], '#e9f5ec', z=4)


def sc_lingerie(S: Scene):
    S.bg_circle(50, 42, 35, '#ffffff', .42)
    S.sparkle(15, 26, 4.2, '#c9708f', z=5); S.sparkle(85, 22, 3.2, '#ffffff', z=5)
    S.dot(83, 58, 2.0, '#e6a9bd'); S.dot(18, 62, 1.8, '#c9708f', alpha=.55)
    S.shadow(50, 75, 24, 3)
    S.line([(50, 14), (50, 18)], '#c79a56', 1.6, z=4)
    xs = [50 + 5 * math.cos(t) for t in np.linspace(math.radians(190), math.radians(340), 16)]
    ys = [14 - 5 * math.sin(t) for t in np.linspace(math.radians(190), math.radians(340), 16)]
    S.line(list(zip(xs, ys)), '#c79a56', 1.6, z=4)
    S.line([(28, 22), (50, 17), (72, 22)], '#c79a56', 1.6, z=4)
    S.line([(41, 21.5), (43.5, 28)], '#b3607f', 1.6, z=5); S.line([(59, 21.5), (56.5, 28)], '#b3607f', 1.6, z=5)
    slip = S.poly([(43.5, 27), (50, 32), (56.5, 27), (63, 68), (37, 68)], '#d98aa8', z=3)
    S.stripes_v(slip, '#e8b3c7', gap=6.5, w_u=1.3, alpha=.55, z=3.4)
    S.dots(slip, [(46, 38), (54, 38), (50, 46), (44, 54), (56, 54), (50, 62)], 1.0, '#fff3f7', alpha=.85)
    for cx in (39.5, 45, 50.5, 56, 61.5):
        S.circle(cx, 68, 3.0, '#f6d6e2', z=4)
    S.poly([(47, 27.5), (50, 30), (53, 27.5), (50, 33)], '#f6d6e2', z=5)


def sc_socks(S: Scene):
    S.bg_circle(50, 42, 35, '#ffffff', .42)
    S.sparkle(16, 24, 4.0, '#e59a3a', z=5); S.sparkle(84, 56, 3.4, '#ffffff', z=5)
    S.dot(82, 24, 2.0, '#2f8f8a'); S.dot(18, 62, 1.8, '#e59a3a', alpha=.6)
    S.shadow(52, 70, 30, 3.5)

    def sock(ox, oy, col, cuff, pattern=None):
        pts = [(0, 0), (12, 0), (12, 30), (31, 30), (37, 35), (37, 43), (31, 48), (7, 48), (0, 41)]
        pts = [(ox + x, oy + y) for x, y in pts]
        p = S.poly(pts, col, z=3)
        S.poly([(ox - 1.5, oy - 2), (ox + 13.5, oy - 2), (ox + 13.5, oy + 6), (ox - 1.5, oy + 6)], cuff, z=4)
        if pattern == 'dots':
            S.dots(p, [(ox + x, oy + y) for x, y in [(6, 14), (6, 24), (22, 36), (30, 40), (18, 44)]], 1.3, '#fff3da')
        if pattern == 'stripes':
            S.stripes_h(p, '#8fd0cc', gap=7, w_u=1.5, alpha=.5, z=3.5)
        return p

    sock(46, 8, '#2f8f8a', '#8fd0cc', 'stripes')
    sock(22, 18, '#e59a3a', '#ffd79a', 'dots')


def sc_women_under(S: Scene):
    S.bg_circle(50, 42, 35, '#ffffff', .42)
    S.sparkle(16, 24, 4.2, '#7a5aa8', z=5); S.sparkle(84, 58, 3.4, '#ffffff', z=5)
    S.dot(83, 24, 1.9, '#e6a9bd'); S.dot(19, 60, 1.8, '#b79fd6')
    S.shadow(50, 68, 26, 3)
    S.poly([(44, 20), (48, 17), (48, 24)], '#e6a9bd', z=5, round_u=.8)
    S.poly([(56, 20), (52, 17), (52, 24)], '#e6a9bd', z=5, round_u=.8)
    S.circle(50, 20.5, 1.8, '#d98aa8', z=6)
    body = S.poly([(28, 26), (72, 26), (68, 42), (60, 55), (54, 62), (50, 57), (46, 62), (40, 55), (32, 42)], '#8a68bd', z=3)
    S.poly([(28, 22.5), (72, 22.5), (72, 30.5), (28, 30.5)], '#6f4fa3', z=4)
    S.dots(S.poly([(28, 22.5), (72, 22.5), (72, 30.5), (28, 30.5)], '#6f4fa3', z=4),
           [(x, 26.5) for x in range(33, 70, 6)], 0.9, '#d9c9f0')
    S.line([(45, 61.5), (38, 47), (34, 34)], '#c6b2e6', 1.8, z=5)
    S.line([(55, 61.5), (62, 47), (66, 34)], '#c6b2e6', 1.8, z=5)
    S.dots(body, [(40, 40), (46, 46), (54, 40), (60, 40), (50, 52)], 1.2, '#c6b2e6', alpha=.85)


def sc_men_under(S: Scene):
    S.bg_circle(50, 42, 35, '#ffffff', .36)
    S.sparkle(16, 24, 4.0, '#ffffff', z=5); S.sparkle(84, 58, 3.2, '#2e5d8a', alpha=.8, z=5)
    S.dot(82, 24, 1.9, '#e0a458'); S.dot(18, 60, 1.8, '#7fa1c4')
    S.shadow(50, 67, 27, 3)
    band = S.poly([(27, 20), (73, 20), (73, 31), (27, 31)], '#f7f2e6', z=4)
    S.stripes_v(band, '#2e5d8a', gap=6, w_u=1.4, alpha=.8)
    S.poly([(27, 30.5), (73, 30.5), (70, 58), (57, 58), (53, 51), (50, 57), (47, 51), (43, 58), (30, 58)],
           '#2e5d8a', z=3)
    S.poly([(34, 40), (44, 40), (42, 52), (32, 52)], '#4f82b3', z=4, alpha=.55)


def sc_kids(S: Scene):
    S.bg_circle(50, 42, 35, '#ffffff', .42)
    S.circle(19, 20, 6.5, '#ffffff', z=4); S.circle(26, 18, 8, '#ffffff', z=4); S.circle(33, 21, 5.5, '#ffffff', z=4)
    S.poly([(16, 22), (34, 22), (34, 26), (16, 26)], '#ffffff', z=4)
    S.sparkle(82, 22, 4.0, '#ffd166', z=5); S.sparkle(86, 56, 3.0, '#ffffff', z=5)
    S.dot(17, 58, 1.9, '#4aa88a', alpha=.5)
    S.shadow(50, 74, 25, 3)
    onesie = S.poly([(36, 18), (44, 16), (48, 22), (52, 22), (56, 16), (64, 18), (73, 28), (66, 35),
                     (62, 31), (62, 56), (55, 65), (50, 60), (45, 65), (38, 56), (38, 31), (34, 35), (27, 28)],
                    '#f08a7a', z=3)
    S.line([(44, 16.5), (50, 22), (56, 16.5)], '#ffe0d6', 1.8, z=5)
    for (sx, sy, ss) in [(44, 35, 2.6), (56, 41, 2.3), (46, 49, 2.2)]:
        S.sparkle(sx, sy, ss, '#ffe08a', z=5)
    S.dot(47, 58.5, 1.2, '#ffe0d6'); S.dot(50, 60, 1.2, '#ffe0d6'); S.dot(53, 58.5, 1.2, '#ffe0d6')
    S.line([(45, 64), (41, 54)], '#d9705f', 1.6, z=5)
    S.line([(55, 64), (59, 54)], '#d9705f', 1.6, z=5)


def sc_broken(S: Scene):
    S.bg_circle(50, 42, 35, '#ffffff', .36)
    for ang in (-150, -115, -65, -30):
        a = math.radians(ang)
        S.line([(50 + 30 * math.cos(a), 40 + 27 * math.sin(a)), (50 + 37 * math.cos(a), 40 + 33 * math.sin(a))],
               '#ffffff', 2.2, z=3, alpha=.9)
    S.sparkle(18, 60, 4.0, '#ffffff', z=5); S.dot(82, 22, 2.2, '#ffd166'); S.dot(84, 62, 1.8, '#ffffff')
    S.shadow(50, 68, 27, 3.2)
    S.line([(30, 24), (38, 14), (52, 17)], '#fff3e2', 1.6, z=4)
    S.poly([(20, 36), (30, 21), (78, 21), (78, 63), (30, 63)], '#e2662f', z=3)
    S.circle(32, 34, 4.4, '#fff3e2', z=4)
    S.circle(32, 34, 2.2, '#e2662f', z=5)
    S.line([(46, 55), (62, 29)], '#fff7ea', 4.4, z=5)
    S.circle(47, 34, 4.0, '#fff7ea', z=5); S.circle(61.5, 50.5, 4.0, '#fff7ea', z=5)
    S.circle(47, 34, 2.2, '#e2662f', z=6); S.circle(61.5, 50.5, 2.2, '#e2662f', z=6)


def sc_wa(S: Scene):
    S.bg_circle(50, 40, 34, '#ffffff', .16)
    S.sparkle(18, 24, 4.0, '#ffffff', z=5, alpha=.85); S.sparkle(83, 58, 3.0, '#ffffff', z=5, alpha=.8)
    S.dot(82, 24, 2.0, '#ffffff', alpha=.6)
    S.ellipse(50, 76, 22, 3, '#0a4f2b', z=2, alpha=.25)


SCENES = [
    ('women', sc_women, 'بيجامات وملابس منزلية نسائية', '217 موديل'),
    ('men', sc_men, 'بيجامات وأطقم رجالي', '78 موديل'),
    ('modest', sc_dress, 'أطقم وفساتين نسائية', '63 موديل'),
    ('sets', sc_robe, 'أطقم نوم وروبات ستان', '68 موديل'),
    ('shorts', sc_satin, 'أطقم ستان', '176 موديل'),
    ('lingerie', sc_lingerie, 'لانجري', '64 موديل'),
    ('socks', sc_socks, 'جوارب', '48 موديل'),
    ('women_underwear', sc_women_under, 'داخلي نسائي', '220 موديل'),
    ('men_underwear', sc_men_under, 'داخلي رجالي', '113 موديل'),
    ('kids', sc_kids, 'أطفال', '2 موديل'),
    ('broken_series', sc_broken, 'سيريات مكسورة', '138 موديل'),
    ('wa', sc_wa, 'حابب تسأل عن موديل؟', 'راسلنا عالواتساب'),
]

GRAD = {
    'women': ('#fde5dd', '#f7c9c7'),
    'men': ('#dceaf7', '#bcd3ec'),
    'modest': ('#fbe2cc', '#f4c4a4'),
    'sets': ('#3b3568', '#565084'),
    'shorts': ('#dff0e1', '#b9dcc2'),
    'lingerie': ('#f6e3ec', '#e9c4d5'),
    'socks': ('#fff0c8', '#ffdc95'),
    'women_underwear': ('#ece2f8', '#d3bfee'),
    'men_underwear': ('#dbe8f5', '#bad3ea'),
    'kids': ('#d9f2e7', '#b5e5d0'),
    'broken_series': ('#ffe1cc', '#ffc29c'),
    'wa': ('#57d98b', '#0f7f43'),
}


WA_PATH = ("M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z")
_wa_img = None


def wa_glyph(hpx, color='#ffffff'):
    global _wa_img
    if _wa_img is None:
        svg = ('<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 24 24">'
               '<path fill="%s" d="%s"/></svg>' % (hpx, hpx, color, WA_PATH))
        open('tmp/_wa.svg', 'w').write(svg)
        import subprocess
        try:
            subprocess.run(['convert', '-background', 'none', 'tmp/_wa.svg', 'tmp/_wa.png'], check=True,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        except Exception:
            subprocess.run(['rsvg-convert', '-w', str(hpx), '-h', str(hpx), '-o', 'tmp/_wa.png', 'tmp/_wa.svg'], check=True)
        _wa_img = Image.open('tmp/_wa.png').convert('RGBA')
    return _wa_img


def render_tile_art(key, wpx, hpx):
    fn = dict((k, f) for k, f, t, s_ in SCENES)[key]
    c1, c2 = GRAD[key]
    S = Scene(wpx, hpx, c1, c2)
    fn(S)
    S.canvas.draw()
    buf = np.asarray(S.canvas.buffer_rgba())
    im = Image.fromarray(buf, 'RGBA').convert('RGB')
    if key == 'wa':
        gh = int(hpx * 0.66)
        g = wa_glyph(220).resize((gh, gh), Image.LANCZOS)
        im = im.convert('RGBA')
        sh = Image.new('RGBA', (gh, gh), (0, 0, 0, 0))
        alpha = g.split()[3].point(lambda v: int(v * 0.28))
        sh.putalpha(alpha)
        im.alpha_composite(sh, ((wpx - gh) // 2, int(hpx * 0.12) + 3))
        im.alpha_composite(g, ((wpx - gh) // 2, int(hpx * 0.12)))
        im = im.convert('RGB')
    return im


def main():
    import os
    os.makedirs('img/cats', exist_ok=True)
    os.makedirs('tmp', exist_ok=True)
    keys = [s[0] for s in SCENES]
    for k in keys:
        im = render_tile_art(k, 450, 352)
        out = 'img/cats/%s.webp' % k
        im.save(out, 'WEBP', quality=84, method=6)
        print('wrote', out, im.size)
    sheet = Image.new('RGB', (3 * 230 + 20, 4 * 190 + 20), (247, 243, 236))
    for i, k in enumerate(keys):
        im = render_tile_art(k, 450, 352).resize((220, 172), Image.LANCZOS)
        sheet.paste(im, (10 + (i % 3) * 230, 10 + (i // 3) * 190))
    sheet.save('tmp/cats_v3_assets_sheet.png')
    print('sheet ok')


if __name__ == '__main__':
    main()
