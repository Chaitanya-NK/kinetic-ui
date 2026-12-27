"""
Security icons.

"""
from kit import *  # noqa: F401,F403

ICONS = {
    "key": "M2 15.5a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0M21 2L11.4 11.6M15.5 7.5L18.5 10.5M19 4L21 6",
}

ICONS.update({
    "shield": SHIELD,
    "shield-check": J(SHIELD, P((9, 12), (11.25, 14.25), (15.5, 10))),
    "shield-alert": J(SHIELD, L(12, 8.5, 12, 12.5), DOT(12, 15.75)),
    "fingerprint": J("M5 9.5a8 8 0 0 1 14 0", "M7.5 18.5c-1-1.6-1.5-3.4-1.5-5.5a6 6 0 0 1 12 0v1", "M10.5 20.5c-1-2.2-1.5-4.6-1.5-7.5a3 3 0 0 1 6 0c0 2.5.4 4.6 1.3 6.5", "M12 13c0 3 .7 5.7 2 8"),
    "lock-keyhole": J(R(4.5, 10.5, 15, 10.5, 3.5), "M8 10.5V8a4 4 0 0 1 8 0v2.5", C(12, 14.75, 1.5), L(12, 16.25, 12, 18)),
})
ICONS.update({
    "ban": J(RING, L(6, 6, 18, 18)),
})
