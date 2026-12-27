"""
Variants: a base icon with a small badge in a corner, like "folder-lock" or "user-clock".

The badge sits in a circle cut out of the base icon (an SVG mask), so the two never collide.
Hand-drawn icons with the same name always win over a generated variant.
"""
from kit import *  # noqa: F401,F403

# name -> (path data, cut-out circle (cx, cy, r))
BR = (18, 18, 6.5)   # bottom-right
TR = (18.5, 5.5, 5)  # top-right, for the notification dot
BADGES = {
    "plus": (J(L(18, 14.75, 18, 21.25), L(14.75, 18, 21.25, 18)), BR),
    "minus": (L(14.75, 18, 21.25, 18), BR),
    "x": (J(L(15.5, 15.5, 20.5, 20.5), L(20.5, 15.5, 15.5, 20.5)), BR),
    "check": (P((14.75, 18.25), (17, 20.5), (21.25, 15.75)), BR),
    "alert": (J(L(18, 14.5, 18, 18.5), DOT(18, 21.25)), BR),
    "clock": (J(C(18, 18, 4), P((18, 16), (18, 18), (19.5, 19))), BR),
    "lock": (J(R(14.75, 17.25, 6.5, 4.75, 1.25), "M16 17.25V16a2 2 0 0 1 4 0v1.25"), BR),
    "search": (J(C(17.25, 17.25, 2.75), L(19.25, 19.25, 21.25, 21.25)), BR),
    "star": (RP([POLAR(18, 18.25, 4.25 if i % 2 == 0 else 1.8, -90 + i * 36) for i in range(10)], 0.35), BR),
    "heart": ("M18 21.5s-3.75-2.2-3.75-4.75A2 2 0 0 1 18 15.5a2 2 0 0 1 3.75 1.25C21.75 19.3 18 21.5 18 21.5z", BR),
    "up": (J(L(18, 21.5, 18, 14.75), P((15.25, 17.5), (18, 14.75), (20.75, 17.5))), BR),
    "down": (J(L(18, 14.5, 18, 21.25), P((15.25, 18.5), (18, 21.25), (20.75, 18.5))), BR),
    "cog": (J(GEAR(18, 18, 4.5, 3.25, 6, 0.3), C(18, 18, 1.25)), BR),
    "dot": (C(18.5, 5.5, 2.5), TR),
}

# Base icons that get every badge.
BASES = """
user users file file-text folder calendar mail message-square chat bell cart card wallet tag home
image camera video mic map-pin map bookmark heart star settings link key clipboard box package
truck store receipt ticket gift building briefcase book headphones music globe printer inbox archive
layers layout table chart bar-chart pie-chart terminal git-branch bug rocket flag lightbulb
palette tv monitor laptop smartphone tablet gamepad plane car bike bus train coffee
utensils shield cloud database server cpu hard-drive wifi phone contact id-card notepad sticky-note
calculator door school backpack hospital pill
""".split()
