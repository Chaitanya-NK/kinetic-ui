"""
Arrows icons.

"""
from kit import *  # noqa: F401,F403

ICONS = {
    "chevron-right": "M9 5l7 7-7 7",
    "chevron-left": "M15 5l-7 7 7 7",
    "chevron-down": "M5 9l7 7 7-7",
    "chevron-up": "M5 15l7-7 7 7",
    "arrow-right": "M4 12h16M14 6l6 6-6 6",
    "arrow-up-right": "M7 17L17 7M8 7h9v9",
    "refresh": "M20 11a8 8 0 0 0-14.6-4.5M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5M20 20v-4h-4",
    "arrow-left": "M19 12L5 12M11 6 L5 12 L11 18",
    "arrow-up": "M12 19L12 5M6 11 L12 5 L18 11",
    "arrow-down": "M12 5L12 19M6 13 L12 19 L18 13",
    "arrow-up-left": "M17 17L7 7M7 16 L7 7 L16 7",
    "arrow-down-right": "M7 7L17 17M17 8 L17 17 L8 17",
    "arrow-down-left": "M17 7L7 17M7 8 L7 17 L16 17",
    "arrow-left-right": "M8 4 L4 8 L8 12M4 8L20 8M16 12 L20 16 L16 20M20 16L4 16",
    "arrow-up-down": "M4 8 L8 4 L12 8M8 4L8 20M12 16 L16 20 L20 16M16 20L16 4",
    "chevrons-left": "M11 17 L6 12 L11 7M18 17 L13 12 L18 7",
    "chevrons-right": "M13 17 L18 12 L13 7M6 17 L11 12 L6 7",
    "chevrons-up-down": "M7 9 L12 4 L17 9M7 15 L12 20 L17 15",
    "repeat": "M17 1 L21 5 L17 9M3 11V9a4 4 0 0 1 4-4h14M7 23 L3 19 L7 15M21 13v2a4 4 0 0 1-4 4H3",
    "shuffle": "M16 3 L21 3 L21 8M4 20L21 3M21 16 L21 21 L16 21M15 15L21 21M4 4L9 9",
    "navigation": "M3 11 L22 2 L13 21 L11 13z",
}

def _arrow4(inward):
    out = []
    for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
        a, b = (12 + sx * 3, 12 + sy * 3), (12 + sx * 8.5, 12 + sy * 8.5)
        tip, tail = (a, b) if inward else (b, a)
        out.append(L(*tail, *tip))
        hx, hy = tip
        dx, dy = (-sx, -sy) if not inward else (sx, sy)
        out.append(P((hx + dx * 4, hy), (hx, hy), (hx, hy + dy * 4)))
    return J(*out)

ICONS.update({
    "corner-down-left": J("M19.5 4.5V9a5.5 5.5 0 0 1-5.5 5.5H4.5", P((8.5, 10.5), (4.5, 14.5), (8.5, 18.5))),
    "undo": J(P((7.5, 4.5), (3.5, 8.5), (7.5, 12.5)), "M3.5 8.5h10a6.25 6.25 0 0 1 0 12.5H10"),
    "redo": J(P((16.5, 4.5), (20.5, 8.5), (16.5, 12.5)), "M20.5 8.5h-10a6.25 6.25 0 0 0 0 12.5H14"),
    "maximize": J(FRAME, L(9.5, 14.5, 14.5, 9.5), P((10.5, 9.5), (14.5, 9.5), (14.5, 13.5))),
    "minimize": J(FRAME, L(14.5, 9.5, 9.5, 14.5), P((9.5, 10.5), (9.5, 14.5), (13.5, 14.5))),
    "expand": _arrow4(False),
    "external-link": J("M10.5 4H7.5A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-3", P((15, 4), (20, 4), (20, 9)), L(20, 4, 11.5, 12.5)),
    "compass": J(RING, RP(ROT([(12, 6), (14.25, 12), (12, 18), (9.75, 12)], 40), 0.6), DOT(12, 12)),
})
ICONS.update({
    "shrink": J(L(2.5, 12, 9, 12), P((6, 9), (9, 12), (6, 15)), L(21.5, 12, 15, 12), P((18, 9), (15, 12), (18, 15)), L(12, 4.5, 12, 19.5)),
    "log-in": J(R(13.5, 3.5, 7, 17, 2.5), L(3, 12, 10.5, 12), P((7.5, 8.5), (11, 12), (7.5, 15.5))),
    "log-out": J(R(3.5, 3.5, 7, 17, 2.5), L(13, 12, 21, 12), P((17.5, 8.5), (21, 12), (17.5, 15.5))),
})
_head = lambda pts: RP(pts, 0.4)
ICONS.update({
    "move": J(L(12, 6, 12, 9.5), L(12, 14.5, 12, 18), L(6, 12, 9.5, 12), L(14.5, 12, 18, 12),
              _head([(12, 2.5), (14.75, 5.75), (9.25, 5.75)]), _head([(12, 21.5), (9.25, 18.25), (14.75, 18.25)]),
              _head([(2.5, 12), (5.75, 9.25), (5.75, 14.75)]), _head([(21.5, 12), (18.25, 14.75), (18.25, 9.25)])),
    "rotate-cw": J("M19.5 15A8 8 0 1 1 18.3 7.2", P((19, 3), (19, 7.5), (14.5, 7.5))),
    "rotate-ccw": J("M4.5 15A8 8 0 1 0 5.7 7.2", P((5, 3), (5, 7.5), (9.5, 7.5))),
})
