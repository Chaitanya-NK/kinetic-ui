import { expect, test, type Page } from "../coverage";
import { blocks, components, prepare, settle } from "./pages";

/**
 * With "reduce motion" on (playwright.config sets reducedMotion: "reduce"), nothing should keep
 * moving once a demo has loaded: no CSS or Web Animations longer than 0.1 s, and no element whose
 * transform or opacity keeps changing (Motion's JavaScript animations). Spinners and other loading
 * indicators are essential motion and may turn. Canvas, video and iframes are out of scope.
 */
const skip: Record<string, string> = {
  "c-live-cursors": "Simulated collaborators move by design (pointer positions, not decoration).",
  "c-agent-plan": "Steps advance on a timer; the content changes, by design.",
  "c-chat-message": "Streams text, by design.",
  "c-chat-contact": "Replies arrive on a timer and each new bubble fades in: the content changes, by design.",
  "c-typing-indicator": "A typing indicator is a status signal, like a spinner.",
};

const ESSENTIAL = '[data-kn-motion="essential"], .animate-kn-spin, [role="progressbar"], [role="status"], canvas, video, iframe';

async function stillness(page: Page) {
  return page.evaluate(async (essential) => {
    const isEssential = (el: Element | null) => !!el?.closest(essential);
    const describe = (el: Element) => {
      const id = el.id ? `#${el.id}` : "";
      const cls = typeof el.className === "string" ? `.${el.className.trim().split(/\s+/).slice(0, 3).join(".")}` : "";
      return `${el.tagName.toLowerCase()}${id}${cls}`.slice(0, 120);
    };
    const problems: string[] = [];
    for (const a of document.getAnimations()) {
      if (a.playState !== "running") continue;
      const target = (a.effect as KeyframeEffect | null)?.target ?? null;
      if (isEssential(target)) continue;
      const t = a.effect?.getComputedTiming();
      const long = t && (t.iterations === Infinity || Number(t.duration) > 100);
      if (long) problems.push(`animation ${(a as CSSAnimation).animationName ?? a.id ?? ""} on ${target ? describe(target) : "?"}`);
    }
    const els = [...document.querySelectorAll("body *")].slice(0, 4000);
    const snap = () => els.map((el) => { const s = getComputedStyle(el); return `${s.transform}|${s.opacity}`; });
    const a = snap();
    await new Promise((r) => setTimeout(r, 450));
    const b = snap();
    els.forEach((el, i) => {
      if (a[i] !== b[i] && !isEssential(el) && el.isConnected) problems.push(`moving ${describe(el)}`);
    });
    return [...new Set(problems)].slice(0, 5);
  }, ESSENTIAL);
}

const cases = [
  ...components.map((n) => ({ key: `c-${n}`, url: `/demo/${n}` })),
  ...blocks.map((n) => ({ key: `b-${n}`, url: `/preview/${n}` })),
];

for (const { key, url } of cases) {
  test(key, async ({ page }) => {
    test.skip(key in skip, skip[key]);
    await prepare(page);
    await page.goto(url);
    await settle(page, 1200);
    expect(await stillness(page), `Still moving with reduced motion on ${url}`).toEqual([]);
  });
}
