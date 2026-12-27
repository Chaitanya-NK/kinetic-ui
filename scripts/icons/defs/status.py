"""
Status icons.

"""
from kit import *  # noqa: F401,F403

ICONS = {
    "alert": "M12 3l10 18H2zM12 10v5M12 18h.01",
    "sparkle": "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z",
}

_tri = RP([(12, 3.5), (21.5, 20), (2.5, 20)], 2)
_oct = RP([POLAR(12, 12, 9.5, 22.5 + i * 45) for i in range(8)], 1.5)
ICONS.update({
    "info": J(RING, "M10.75 11h1.25v5.5", L(10.5, 16.5, 13.5, 16.5), DOT(12, 7.75)),
    "alert-circle": J(RING, L(12, 7.5, 12, 12.5), DOT(12, 16)),
    "help-circle": J(RING, "M9.5 9.5a2.5 2.5 0 1 1 3.6 2.25c-.65.32-1.1.95-1.1 1.7v.3", DOT(12, 16.75)),
    "alert-triangle": J(_tri, L(12, 9.5, 12, 13.5), DOT(12, 16.75)),
})
_oct = RP([POLAR(12, 12, 9.75, 22.5 + i * 45) for i in range(8)], 0.75)
_oct = RP([POLAR(12, 12, 9.75, i * 45) for i in range(8)], 1.25)
_oct = RP([POLAR(12, 12, 10.25, 22.5 + i * 45) for i in range(8)], 1.25)
ICONS.update({
    "octagon-x": J(_oct, L(9.25, 9.25, 14.75, 14.75), L(14.75, 9.25, 9.25, 14.75)),
})
