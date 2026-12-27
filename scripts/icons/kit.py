"""
Drawing helpers for Kinetic icons: a 24x24 grid, 2px round stroke.
Every helper returns SVG path data as a string; join them with J().
"""
import math, json, os

def f(n):
    n = round(n, 2)
    return str(int(n)) if n == int(n) else str(n)

def C(cx, cy, r):
    return f"M{f(cx-r)} {f(cy)}a{f(r)} {f(r)} 0 1 0 {f(2*r)} 0a{f(r)} {f(r)} 0 1 0 {f(-2*r)} 0"

def R(x, y, w, h, r=0):
    if not r:
        return f"M{f(x)} {f(y)}h{f(w)}v{f(h)}h{f(-w)}z"
    return (f"M{f(x+r)} {f(y)}h{f(w-2*r)}a{f(r)} {f(r)} 0 0 1 {f(r)} {f(r)}v{f(h-2*r)}"
            f"a{f(r)} {f(r)} 0 0 1 {f(-r)} {f(r)}h{f(-(w-2*r))}a{f(r)} {f(r)} 0 0 1 {f(-r)} {f(-r)}"
            f"v{f(-(h-2*r))}a{f(r)} {f(r)} 0 0 1 {f(r)} {f(-r)}z")

def P(*pts, close=False):
    s = "M" + " L".join(f"{f(x)} {f(y)}" for x, y in pts)
    return s + ("z" if close else "")

def L(x1, y1, x2, y2):
    return f"M{f(x1)} {f(y1)}L{f(x2)} {f(y2)}"

def ARC(cx, cy, r, a0, a1):
    """Arc from angle a0 to a1 (degrees, 0 = east, clockwise positive in screen space)."""
    x0, y0 = cx + r * math.cos(math.radians(a0)), cy + r * math.sin(math.radians(a0))
    x1, y1 = cx + r * math.cos(math.radians(a1)), cy + r * math.sin(math.radians(a1))
    large = 1 if (a1 - a0) % 360 > 180 else 0
    return f"M{f(x0)} {f(y0)}A{f(r)} {f(r)} 0 {large} 1 {f(x1)} {f(y1)}"

def DOT(x, y):
    return f"M{f(x)} {f(y)}h.01"

def J(*parts):
    return "".join(parts)

CIRCLE = C(12, 12, 9)


def E(cx, cy, rx, ry):
    """Ellipse."""
    return f"M{f(cx-rx)} {f(cy)}a{f(rx)} {f(ry)} 0 1 0 {f(2*rx)} 0a{f(rx)} {f(ry)} 0 1 0 {f(-2*rx)} 0"

def RP(pts, r=1.5, close=True):
    """Polygon (or open polyline) with every inner corner softened by a curve of size r."""
    n = len(pts)
    def cut(a, b, d):
        dx, dy = b[0] - a[0], b[1] - a[1]
        ln = math.hypot(dx, dy) or 1
        d = min(d, ln / 2)
        return (a[0] + dx * d / ln, a[1] + dy * d / ln)
    out = []
    idx = range(n) if close else range(1, n - 1)
    if not close:
        out.append(f"M{f(pts[0][0])} {f(pts[0][1])}")
    for k, i in enumerate(idx):
        prev, cur, nxt = pts[i - 1], pts[i], pts[(i + 1) % n]
        a, b = cut(cur, prev, r), cut(cur, nxt, r)
        out.append(("M" if close and k == 0 else "L") + f"{f(a[0])} {f(a[1])}Q{f(cur[0])} {f(cur[1])} {f(b[0])} {f(b[1])}")
    if close:
        out.append("z")
    else:
        out.append(f"L{f(pts[-1][0])} {f(pts[-1][1])}")
    return "".join(out)

def POLAR(cx, cy, r, deg):
    """Point on a circle; 0 deg = east, clockwise."""
    return (cx + r * math.cos(math.radians(deg)), cy + r * math.sin(math.radians(deg)))

def RAYS(cx, cy, r0, r1, n, start=0):
    """n short spokes between radius r0 and r1."""
    out = []
    for i in range(n):
        a = start + i * 360 / n
        x0, y0 = POLAR(cx, cy, r0, a)
        x1, y1 = POLAR(cx, cy, r1, a)
        out.append(L(x0, y0, x1, y1))
    return "".join(out)

def T(d, dx=0, dy=0, s=1, cx=12, cy=12):
    """Move and scale absolute path data (only absolute M/L/Q/C/A/H/V commands with plain numbers)."""
    import re
    toks = re.findall(r"[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?", d)
    out, cmd, args = [], None, []
    arity = {"M": 2, "L": 2, "Q": 4, "C": 6, "T": 2, "S": 4, "A": 7, "H": 1, "V": 1, "Z": 0}
    def flush():
        if cmd is None:
            return
        u = cmd.upper()
        if u == "Z":
            out.append(cmd); return
        k = arity[u]
        for j in range(0, len(args), k):
            g = args[j:j+k]
            rel = cmd.islower()
            if u == "A":
                g = [g[0]*s, g[1]*s, g[2], g[3], g[4], g[5]*s + (0 if rel else cx + (g[5]-cx)*s - g[5]*s + dx), g[6]*s + (0 if rel else cy + (g[6]-cy)*s - g[6]*s + dy)]
                if not rel:
                    g[5] = cx + (args[j+5]-cx)*s + dx; g[6] = cy + (args[j+6]-cy)*s + dy
            elif u == "H":
                g = [g[0]*s if rel else cx + (g[0]-cx)*s + dx]
            elif u == "V":
                g = [g[0]*s if rel else cy + (g[0]-cy)*s + dy]
            else:
                g = [(v*s if rel else (cx + (v-cx)*s + dx if q % 2 == 0 else cy + (v-cy)*s + dy)) for q, v in enumerate(g)]
            out.append(cmd + " ".join(f(v) for v in g))
    for t in toks:
        if t.isalpha():
            flush(); cmd, args = t, []
        else:
            args.append(float(t))
    flush()
    return "".join(out)

# ── Kinetic house style ─────────────────────────────────────────────────
# Frames are softer than most sets (corner radius 3.5), rings are a touch smaller (r 8.5), and
# details sit on whole or half units so icons stay crisp at 16, 20 and 24 px.
FRAME = R(3.5, 3.5, 17, 17, 3.5)
RING = C(12, 12, 8.5)

def ROT(pts, deg, cx=12, cy=12):
    """Rotate points around (cx, cy); positive = clockwise on screen."""
    a = math.radians(deg)
    ca, sa = math.cos(a), math.sin(a)
    return [(cx + (x - cx) * ca - (y - cy) * sa, cy + (x - cx) * sa + (y - cy) * ca) for x, y in pts]

def ROTL(x1, y1, x2, y2, deg, cx=12, cy=12):
    (a, b), (c, d) = ROT([(x1, y1), (x2, y2)], deg, cx, cy)
    return L(a, b, c, d)

def GEAR(cx, cy, ro, ri, teeth, r=0.9):
    """Gear outline with `teeth` flat-topped teeth between radius ri and ro."""
    pts = []
    step = 360 / teeth
    for i in range(teeth):
        a = -90 + i * step
        for da, rr in ((-0.3, ri), (-0.18, ro), (0.18, ro), (0.3, ri)):
            pts.append(POLAR(cx, cy, rr, a + da * step))
    return RP(pts, r)

# Kinetic file: soft corners, with the top-right corner scooped out instead of folded.
FILE = "M7.5 3H14.5a5 5 0 0 0 5 5v10.5A2.5 2.5 0 0 1 17 21H7.5A2.5 2.5 0 0 1 5 18.5v-13A2.5 2.5 0 0 1 7.5 3z"
FILE_CURL = ""
# Kinetic folder: rounded tab on the left, flat front.
FOLDER = "M3 7.5A2.5 2.5 0 0 1 5.5 5h3.6l2 2.25h7.4a2.5 2.5 0 0 1 2.5 2.5v8.75a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5z"

def EROT(cx, cy, rx, ry, deg):
    """Ellipse rotated by deg."""
    (x0, y0), (x1, y1) = ROT([(cx - rx, cy), (cx + rx, cy)], deg, cx, cy)
    return f"M{f(x0)} {f(y0)}A{f(rx)} {f(ry)} {f(deg)} 1 0 {f(x1)} {f(y1)}A{f(rx)} {f(ry)} {f(deg)} 1 0 {f(x0)} {f(y0)}"

def CAPSULE(x1, y1, x2, y2, r):
    """Pill shape between two centre points."""
    dx, dy = x2 - x1, y2 - y1
    ln = math.hypot(dx, dy)
    nx, ny = -dy / ln * r, dx / ln * r
    return (f"M{f(x1+nx)} {f(y1+ny)}L{f(x2+nx)} {f(y2+ny)}A{f(r)} {f(r)} 0 0 0 {f(x2-nx)} {f(y2-ny)}"
            f"L{f(x1-nx)} {f(y1-ny)}A{f(r)} {f(r)} 0 0 0 {f(x1+nx)} {f(y1+ny)}z")

# Kinetic shield and cloud, shared by their variants.
SHIELD = "M12 3c2.3 1.6 4.8 2.5 7.5 2.5V11c0 5-3.2 8.5-7.5 10-4.3-1.5-7.5-5-7.5-10V5.5C7.2 5.5 9.7 4.6 12 3z"
