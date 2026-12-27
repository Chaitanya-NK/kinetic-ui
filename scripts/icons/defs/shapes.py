"""
Shapes icons.

"""
from kit import *  # noqa: F401,F403

ICONS = {
    "circle": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
    "toggle-left": "M7 6h10a6 6 0 0 1 6 6v0a6 6 0 0 1 -6 6h-10a6 6 0 0 1 -6 -6v0a6 6 0 0 1 6 -6zM4 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
    "toggle-right": "M7 6h10a6 6 0 0 1 6 6v0a6 6 0 0 1 -6 6h-10a6 6 0 0 1 -6 -6v0a6 6 0 0 1 6 -6zM14 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",
}

def _ngon(n, r, start, cx=12, cy=12):
    return [POLAR(cx, cy, r, start + i * 360 / n) for i in range(n)]

ICONS.update({
    "square": FRAME,
    "triangle": RP([(12, 3.5), (21, 19.5), (3, 19.5)], 2),
    "hexagon": RP(_ngon(6, 9.25, 0), 1.5),
    "check-square": J(FRAME, P((8, 12.5), (10.75, 15.25), (16, 9.5))),
    "infinity": "M12 12L15 9a4.24 4.24 0 1 1 0 6L9 9a4.24 4.24 0 1 0 0 6z",
    "target": J(RING, C(12, 12, 4.5), L(12, 12, 19, 5), P((16, 4.5), (19.5, 4.5), (19.5, 8))),
})
ICONS.update({
    "crosshair": J(RING, RAYS(12, 12, 3.75, 6.25, 4, -90), DOT(12, 12)),
})
ICONS.update({
    "diamond": RP([(12, 3), (21, 12), (12, 21), (3, 12)], 3),
})
