# Meddy Oil & Gas: MASTER FIX PROMPT (paste into Antigravity)

Paste everything below the line into the existing Meddy project. Read `AGENTS.md` and `/docs/playbook.md` first. Load `motion-director`, `brand-guardian`, `provenance-and-facts`, and `visual-qa`.

The full findings are in `/docs/04_MEDDY_AUDIT_V2.md`. If that file is missing, the issues are repeated below.

---

## 0. RULES FOR THIS RUN

1. Work phase by phase in the order below, starting with Phase 0. After each phase, post a short report with evidence. Do not start the next phase before the report.
2. **No claim of "done" without proof**: screenshots, a Playwright recording, or a command output. The old `fidelity-report.md` claimed a perfect match while the build had many defects. Rewrite it from measured results at the end.
3. Do not invent facts, numbers, names, or certifications. Placeholders stay placeholders.
4. The logo is only ever used from `assets/logo/` files. Never redraw, recolour, or regenerate it.
5. Do not change what is not listed. If you spot another defect, log it in `docs/found-issues.md` and carry on.
6. Locked versions are `gsap 3.15.1`, `next 15.5.29`, `lenis ^1.1`. In `package.json` raise gsap to `^3.15.0` so SplitText `mask` and `autoSplit` are always available. Verify the API against the installed version before using it.

---

## PHASE 0: REPRODUCE AND FIX THE NAVIGATION ERROR (do this before anything else)

Report from the client: **clicking the nav bar links shows an error and the page does not load.** The exact message has not been captured, so find it first. Do not guess and do not move to Phase A until navigation works.

### 0.1 Reproduce

1. Run `npm ci`, then test **both** `npm run dev` and `npm run build && npm run start`. Note which one fails. (In `next dev`, each route compiles the first time it is visited and can look stuck for several seconds. That is normal in dev and is not a bug, so confirm in the production build.)
2. Write `scripts/nav-smoke.mjs` with Playwright. For each of `/`, `/about`, `/services`, every `/services/[slug]`, `/projects`, `/qhse`, `/careers`, `/contact`, `/privacy`, and `/does-not-exist`:
   * direct load, then
   * a client side click on the matching link from the Home page header, from a deep page, and from the mobile menu (390px wide).
3. For each run capture: `pageerror`, `console.error`, unhandled promise rejections, failed network requests, the HTTP status, and any text inside the Next error overlay (`nextjs-portal`). Assert that the page `h1` is visible within 5 seconds. Save a screenshot per failure and write everything to `qa/nav-report.json`.
4. Post the report. Name the exact error text and the exact link that causes it.

### 0.2 Suspects to confirm or rule out (with evidence for each)

* **Missing icon exports.** The code imports `CheckCircle`, `CheckCircle2`, and `AlertTriangle` from `lucide-react` 1.75. These are old alias names. If any is undefined in the installed version, React throws "Element type is invalid" on every page that renders it. Check each imported icon with a small Node script against the installed package, and replace any missing or deprecated name with its current one (for example `CircleCheck`, `CircleCheckBig`, `TriangleAlert`). Verify the new names exist before using them.
* **Exceptions inside animation effects.** `SplitText` or `ScrollTrigger` running on a missing or detached node, `document.fonts` access, or a React `removeChild` error when leaving a pinned section.
* **Leaked animations.** `Hero`, `ServicesSection`, `HowWeWork`, `AboutSection`, and others create tweens and ScrollTriggers in `useEffect` with no cleanup. Convert every one to `useGSAP` with a `scope` so everything reverts on unmount.
* **Dead or stuck curtain.** The page transition is not wired today (B4), and once it is, a stuck curtain would look exactly like a page that never loads. The failsafe in B4 covers this.
* **Scroll left locked.** Any path that calls `lenis.stop()` or sets `document.body.style.overflow = "hidden"` must always undo it, including on route change and on error.
* **Hash links.** Any link such as `/#contact` from another page must navigate first and then scroll, and must never start a curtain on the same path.

### 0.3 Make failures survivable

* Add `src/app/error.tsx` (a client error boundary with a `reset()` button and a link home) and `src/app/global-error.tsx`. A client side error must never leave a white screen.
* Add `src/app/loading.tsx` with a slim navy and orange progress bar so a slow navigation shows feedback instead of a frozen page.
* Add `src/app/not-found.tsx` styling check (it exists) and make sure it renders inside the layout.

### 0.4 Exit condition

`qa/nav-report.json` shows **zero errors and every `h1` visible** for every route, on `dev` and on the production build, for desktop clicks, deep page clicks, and the mobile menu. Attach it. If you cannot reproduce the error, stop and ask me for the exact error text, the URL, and whether I am on localhost or the deployed site.

---

## PHASE A: IMAGES (blockers)

### A1. Remove the bad images and regenerate

Delete these from `public/images/` and `masters/`, and remove every reference:

| File | Reason |
|---|---|
| `service-drilling.webp` | It is the oilrig reference screenshot with template numbers |
| `service-wireline.webp` | Shows "MEDDY GLOBAL SOLUTIONS" badge, a wrong teal logo, and a floating icon |
| `service-engineering.webp` | A code screenshot |
| `service-well-construction.webp` | Distorted artefact |
| `service-procurement.webp` | Retail warehouse with cardboard boxes |
| `careers-banner-*`, `mission-team-*` | Duplicate crops of the About engineer |
| `qhse-toolbox-talk.png`, `hero-nigerian-engineer.png`, `about-nigerian-engineer.png`, `service-marine.webp` | Old, unreferenced or superseded |
| `masters/test-*.png` (all 16) | Scratch files |

Regenerate **only** these with the prompts in `02_MEDDY_IMAGE_PROMPTS.md`, which are written for a no text, blank patch workflow:

* `hero-desktop`, `hero-mobile` (the current hero is soft and the subject is small. Subject must fill the right third.)
* The eight service images for the **Geoplex service set** (Phase D2): `service-well-construction`, `service-oilfield`, `service-wireline-testing`, `service-drilling-engineering`, `service-pressure-pumping`, `service-integrated`, `service-fpso-vessel`, `service-power`. Prompts are in the addendum at the end of `02_MEDDY_IMAGE_PROMPTS.md`. Delete `service-pipeline`, `service-procurement`, `service-engineering`, `service-drilling`, and `service-wireline` and every export of them, because those lines are removed.
* `mission-team`, `careers-banner`, `qhse-banner`, `qhse-banner-mobile`

If you cannot generate images in this workspace, create `docs/image-brief.md` listing each file, its aspect, master size, and prompt, put a neutral navy placeholder with the correct aspect ratio in the slot, and **stop and tell me**. Do not substitute stock screenshots, template art, or code screenshots.

### A2. Logo on clothing (redo the composites)

The current hero composite is a flat white square over the hard hat, overlapping the safety glasses, plus a misaligned chest tile. Redo all composites with this method:

1. Find the blank patch on the chest and the front of the hard hat. Record x, y, width, rotation, and skew per image in `assets/logo/placements.json`.
2. **White or orange hard hat:** place `meddy-mark.png` (transparent) directly on the hat. No white tile. Width about 35% of the hat width, centred above the brim, clear of any glasses.
3. **Navy coverall chest:** use `meddy-mark-on-white-patch.png` but scaled and rotated to sit **inside** the existing blank patch, with 1px of fabric visible all around. Add a faint stitched edge.
4. Warp with perspective and a gentle displacement map so it follows the fabric or hat curvature. Multiply a copy of the underlying texture at 10 to 15% so it looks embroidered or printed.
5. Never change the logo's hue, proportions, or shapes. Zoom to 200% on every composite and compare against the source file. If the edges drift, redo it.
6. Run `scripts/qa-images.mjs` (A4) before accepting.

### A3. Wire every component to the optimised exports

Use `<picture>` with AVIF, then WebP, with proper `srcset`, `sizes`, `width`, and `height`. No `fill` images without a reserved aspect ratio. Only the hero image has `fetchpriority="high"`.

| Place | Source |
|---|---|
| Hero desktop | `hero-desktop-{768,1280,1920,2560}` |
| Hero below 768px | `hero-mobile-{780,1170}` (art directed, a different crop, not the same image object-fitted) |
| About image 1 | `about-engineer-{800,1200}` |
| About image 2 | `about-tank-{800,1200}` |
| Mission block (new, Phase D) | `mission-team-{1280,1920}` |
| QHSE banner | `qhse-banner-{1600,2560}`, below 768px `qhse-banner-mobile-{720,1080}` |
| Careers | `careers-banner-{1280,1920}` |
| Services list sticky preview | `service-*-preview` |
| Service detail hero | `service-*-hero` |
| Service cards, mobile rows | `service-*-thumb` |

Use the existing `src/lib/placeholders.json` blur data as the low quality placeholder for each image (a CSS background fade, no `filter: blur` animation).

### A4. Image QA gate (`scripts/qa-images.mjs`, run in `npm run qa:images`)

The script must fail the build if:
* any file in `public/images/` is not referenced in `src`
* any referenced image is missing
* any image exceeds its budget (hero 260 KB, banners 200 KB, others 150 KB at the largest width)
* an OCR pass (`tesseract.js`) finds any of these strings in any image: `MEDDY`, `GLOBAL`, `SOLUTIONS`, `LTD`, `OILRIG`, `4,20`, or more than 3 characters of readable text of any kind
* two images are perceptually identical (hash compare), so the mission/careers duplicate cannot happen again

---

## PHASE B: MOTION BUG FIXES

### B1. One reveal gate (`src/lib/motion/revealGate.ts`)

All above the fold animation must wait for this gate. Nothing may animate behind the intro panel or the page curtain.

```ts
type Gate = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  ready: () => Promise<void>;
};

function create(): Gate {
  let resolve: () => void = () => {};
  let p = Promise.resolve();
  const g: Gate = {
    isOpen: true,
    open() { if (g.isOpen) return; g.isOpen = true; resolve(); },
    close() { if (!g.isOpen) return; g.isOpen = false; p = new Promise<void>((r) => (resolve = r)); },
    ready() { return g.isOpen ? Promise.resolve() : p; },
  };
  return g;
}

export const revealGate: Gate = ((globalThis as any).__revealGate ??= create());
```

Rules:
* On first load with the intro playing: the head script closes the gate. The Preloader opens it **at the start of the panel lift**.
* On first load with the intro skipped (repeat visit): open the gate immediately and run the hero in quick mode (Section C7).
* On every internal navigation: `TransitionOverlay` closes the gate when the cover starts and opens it 200ms into the lift.
* Back and forward navigation: gate opens at once, quick mode.
* **Failsafe:** if the gate has not opened within 5 seconds, open it. If any `[data-reveal]` element is still hidden 6 seconds after load, call `gsap.set(el, { clearProps: "all" })` on it and make it visible. A broken animation must never leave content hidden.

### B2. Pre-hide without flash, and no JS fallback

Extend the existing head script:

```js
try {
  var d = document.documentElement;
  d.classList.add("js-motion");
  d.dataset.intro = sessionStorage.getItem("meddy_intro_v2") ? "skip" : "play";
} catch (e) {}
```

In `globals.css`:

```css
html.js-motion [data-reveal] { visibility: hidden; }
@media (prefers-reduced-motion: reduce) {
  html.js-motion [data-reveal] { visibility: visible; }
}
```

In `layout.tsx` add `<noscript><style>[data-reveal]{visibility:visible!important}</style></noscript>`. Remove the `classList.add("js-motion")` line from `MotionProvider` (it is too late there).

Every reveal component renders `data-reveal` on its root and sets `visibility: visible` itself **after** it has created its split and its initial state, never before.

### B3. Rewrite `RevealLines` with a real mask

Required behaviour:
* `SplitText.create(el, { type: "lines", mask: "lines", autoSplit: true, linesClass: "split-line", onSplit(self) { ... } })`
* Wait for `document.fonts.ready` before splitting.
* Return the animation from `onSplit` so SplitText can restore progress when it re-splits on resize or font change.
* Animation: `yPercent: 115` to `0`, `skewY: 3` to `0`, `DUR.line`, `EASE.out`, `STAGGER.line`.
* Props: `trigger: "scroll" | "gate"`. `scroll` uses `ScrollTrigger` with `start: "top 85%"`, `once: true`, but **first awaits `revealGate.ready()`** so top of page items wait for the intro. `gate` plays as soon as the gate opens.
* Use `useGSAP({ scope })` from `@gsap/react` so React Strict Mode and route changes clean up correctly.
* Reduced motion: do nothing but make the element visible.
* `text-wrap: balance` stays.

Apply the same gate and `data-reveal` rules to `RevealWords` (keep the `<768px` skip) and `FadeUp`. `FadeUp` must read `revealGate.ready()` before registering its ScrollTrigger.

### B4. Wire the page transition and fix its bug

1. Create `AppLink` (a wrapper around `next/link` that calls `navigate()`), and use it for **every** internal link: Header (desktop, dropdown, mobile menu), Footer, `Button` (when `href` is internal), service rows and cards, breadcrumbs, CTAs. Search the repo for `from "next/link"` and replace each.

```tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTransitionRouter } from "@/components/motion/PageTransition";

export default function AppLink({ href, onClick, ...rest }: React.ComponentProps<typeof Link>) {
  const { navigate } = useTransitionRouter();
  const pathname = usePathname();
  const h = String(href);
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        const external = /^(https?:|mailto:|tel:)/.test(h);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || external) return;
        const url = new URL(h, window.location.origin);
        if (url.pathname === pathname) {
          // same page: hash scroll through Lenis, never a curtain
          if (url.hash) {
            e.preventDefault();
            (window as any).__lenis?.scrollTo(url.hash, { offset: -80 });
          }
          return;
        }
        e.preventDefault();
        navigate(h);
      }}
    />
  );
}
```

2. **Delete** `ScrollTrigger.getAll().forEach((t) => t.kill())` from `TransitionOverlay`. Component cleanups (`useGSAP`) already clean their own triggers. After the pathname changes, only call `ScrollTrigger.refresh()` once, after `document.fonts.ready` and one `requestAnimationFrame`.
3. The overlay logic must not rely on a stale `isTransitioning` closure. Use a ref for the busy flag.
4. Failsafe: if the pathname has not changed 3 seconds after the cover finished, lift the curtain anyway and call `router.push` again. A curtain must never get stuck.
5. Same path with a different hash must never start a curtain (handled in `AppLink`).
6. Close the reveal gate at cover start. Open it 200ms into the lift (B1).
7. Back and forward: no curtain, quick reveal.

### B5. Rewrite the preloader (`Preloader.tsx`)

Keep the visual design (navy panel, droplet fill reveal, MEDDY wordmark rise). Fix the timing.

* One master timeline built **once**, paused, with labels, not tweens appended later at absolute times.

```ts
const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.out } });
tl.addLabel("fill", 0.15)
  .fromTo(logo, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 0.8 }, "fill")
  .addLabel("words", 0.95)
  .from([word1, word2], { yPercent: 110, duration: 0.8, stagger: 0.06 }, "words")
  .addLabel("hold", 1.25);

const ready = Promise.all([
  document.fonts.ready,
  decode("/meddy-mark.png"),
  decode(heroSrc),            // the real hero image the page will show
  new Promise((r) => setTimeout(r, 1200)),
]);

tl.play();                                    // plays fill and words immediately
await Promise.all([ready, tl.then()]);         // waits for BOTH the load and the animation
const out = gsap.timeline({ onComplete: finish });
out.to([badge, words], { opacity: 0, duration: 0.12 })
   .to(panel, { yPercent: -100, duration: 0.7, ease: EASE.inOut,
                onStart: () => { sessionStorage.setItem("meddy_intro_v2", "1"); revealGate.open(); } }, ">0.05");
```

* The hero photo must be decoded before the panel lifts, so the lift reveals a finished image.
* Call `lenis.stop()` during the intro and `lenis.start()` in `finish`.
* Skip (click, Enter, Space, Escape): complete the panel in 300ms and open the gate. Store the session flag.
* The skip button gets `role="button"`, the panel has `role="dialog" aria-modal="true"` and focus moves to the skip control. Restore focus to the page afterwards.
* Cap the whole intro at 4 seconds. After that, lift regardless.
* The hero image `decode()` must have a 2.5s timeout so a slow network never traps the visitor.
* Remove the `meddy_intro_lift` window event. The reveal gate replaces it.

### B6. Header and hamburger

**Header**
* Height 80px at 1024px and up, 64px below. Match the spec.
* Hide on scroll down, show on scroll up, `transform` only, 320ms. Never hide within 80px of the top or while the menu is open.
* Logo: use `meddy-mark.png` (not `favicon-32x32.png`) rendered at 36px with `width`/`height` 128 so it is sharp on retina.
* Remove `animate-in`. Animate the Services dropdown with GSAP: 280ms opening (`y: 8` to `0`, opacity), 40ms item stagger, 160ms closing, keyboard accessible, `aria-expanded`, hover only on `(hover: hover)`.
* Search: **build real search** (Phase D3). Keep the search button on desktop and mobile, add the `Ctrl+K` and `Cmd+K` shortcut, and remove the old placeholder modal.

**Hamburger button (fix the X)**
* The bar container must be **10px tall**: two 2px bars at `top: 0` and `bottom: 0`, so their centres are 8px apart. The morph then moves each bar exactly ±4px to the centre line before rotating, so the X is perfectly crossed.
* Remove Tailwind `transition-transform` from the bars. GSAP owns their transforms.
* Use one reversible timeline. Rapid toggling must reverse from the current progress.

**Menu panel**
* Always mounted, `visibility: hidden` when closed. No conditional mount.
* Open timeline (the spec in `03_MEDDY_APPLE_MOTION_PROMPT.md`, Section 4.3): panel `clip-path` from `inset(0 0 100% 0)` to `inset(0)` over 0.7s `power3.inOut`; link lines rise masked (`yPercent: 110`) with 60ms stagger; index numbers fade; hairlines draw from the left; CTA and address fade up.
* Close: `timeScale(1.4).reverse()`, then `visibility: hidden`.
* While open: `inert` on `main` and `footer`, body scroll locked, `lenis.stop()`, focus moves to the first link, focus trapped, `Escape` closes, focus returns to the button.
* The Services accordion animates its height with GSAP (`height: "auto"`), with the chevron rotating 180 degrees over 320ms.
* Closes automatically on route change, in step with the page curtain.
* Reduced motion: 250ms opacity fade, no clip, no stagger.

---

## PHASE C: THE HERO MOTION SYSTEM ("Hero Director")

Goal: a hero that feels alive, layered, and cinematic, without any glow, bounce, or gimmick. Everything runs on `transform` and `opacity`, at 60fps, and is fully controlled by the reveal gate.

### C1. Design fixes first (match the reference)

* H1: **sentence case**, not uppercase. `Engineering the Energy Future` on two balanced lines.
* Remove the boxed card, its `shadow-2xl`, its background, and the "HEADQUARTERS LEKKI, LAGOS" mono line. The reference has the three stacked words (Safety, Reliability, Performance, middle word orange) floating bottom right over a large translucent ghost word. Keep `MEDDY` as the ghost word.
* Scrim: one linear gradient, left to right, for legibility only.
* Add a small scroll cue (see C5).

### C2. Layer structure (each wrapper owns one kind of transform, so nothing fights)

```
<section data-hero-root>
  <div data-hero-scroll>            // owns SCROLL parallax: yPercent, scale
    <div data-p-bg>                 // owns POINTER parallax: x, y
      <div data-p-drift>            // owns AMBIENT drift: scale, xPercent (optional)
        <div data-hero-bg>          // owns ENTRANCE: scale
          <picture> ... </picture>
          <video data-hero-video> (optional, C8)
        </div>
      </div>
    </div>
  </div>
  <div data-hero-scrim />           // legibility gradient, static
  <div data-hero-expose />          // navy overlay used for the exposure fade-in
  <div data-hero-subject />         // optional cutout layer (C9)
  <div data-hero-content> ... </div>
  <div data-hero-ghost>MEDDY</div>
  <div data-hero-cue />
</section>
```

Do not put Tailwind `scale-*` or `transform` classes on any animated element. The current hero does, and it compounds with GSAP's transform.

### C3. Entrance timeline (plays when the reveal gate opens, overlapping the panel lift)

Time zero is the moment the gate opens, which is the start of the panel lift.

| Time | What | Duration | Ease |
|---|---|---|---|
| 0.00s | Background `scale 1.18` to `1.04`, one slow settle | 2.0s | `expo.out` |
| 0.00s | Exposure overlay `opacity 0.55` to `0` (the photo "develops" out of darkness) | 1.2s | `power2.out` |
| 0.10s | Header `y -24` to `0`, opacity | 0.64s | out |
| 0.15s | Eyebrow chip: background draws left to right (`scaleX 0` to `1`, origin left), dot and text fade in after 0.12s | 0.7s | out |
| 0.25s | H1 lines rise from masks: `yPercent 115` to `0`, `skewY 3` to `0`, stagger 0.09 | 1.1s | `expo.out` |
| 0.55s | Lead paragraph lines rise from masks, stagger 0.06 | 0.9s | out |
| 0.75s | CTA buttons rise 16px, `scale 0.98` to `1`, stagger 0.08 | 0.7s | out |
| 0.90s | Right stack: top hairline draws (`scaleX`), the three words rise from masks, stagger 0.08 | 0.9s | out |
| 1.00s | Ghost word `MEDDY`: `xPercent 6` to `0`, opacity 0 to its resting 0.06 | 1.2s | out |
| 1.40s | Scroll cue: the line draws down once (`scaleY 0` to `1`) and stays | 1.0s | out |

Total about 2.4s after the gate opens. It starts under the lifting panel, so the visitor sees the hero already moving as the panel clears.

### C4. Pointer parallax (desktop, fine pointer only)

Active only when `(hover: hover) and (pointer: fine)`, width at least 1024px, and not reduced motion. Use `gsap.quickTo` so the motion is smooth and cheap.

```ts
const bgX = gsap.quickTo(q("[data-p-bg]"), "x", { duration: 0.9, ease: "power3.out" });
const bgY = gsap.quickTo(q("[data-p-bg]"), "y", { duration: 0.9, ease: "power3.out" });
const txX = gsap.quickTo(q("[data-hero-content]"), "x", { duration: 1.1, ease: "power3.out" });
const txY = gsap.quickTo(q("[data-hero-content]"), "y", { duration: 1.1, ease: "power3.out" });
const gX  = gsap.quickTo(q("[data-hero-ghost]"), "x", { duration: 1.3, ease: "power3.out" });

const onMove = (e: PointerEvent) => {
  const r = root.getBoundingClientRect();
  const nx = (e.clientX - r.left) / r.width - 0.5;   // -0.5 to 0.5
  const ny = (e.clientY - r.top) / r.height - 0.5;
  bgX(nx * -24); bgY(ny * -14);       // photo moves against the cursor (depth 1)
  txX(nx * 8);   txY(ny * 5);         // text moves slightly with it (foreground)
  gX(nx * 20);                        // ghost word drifts further (mid depth)
  // if the subject cutout exists: x nx * -44, y ny * -22 (nearest layer)
};
root.addEventListener("pointermove", onMove, { passive: true });
root.addEventListener("pointerleave", () => { bgX(0); bgY(0); txX(0); txY(0); gX(0); });
```

Rules: pause (remove listeners) when the hero is off screen, reset to rest on `pointerleave`, never move text more than 8px, never move any layer more than 44px. Touch and reduced motion get none of this.

### C5. Scroll exit (scrubbed, no pin)

One `ScrollTrigger` timeline from `top top` to `bottom top`, `scrub: 0.6`, `invalidateOnRefresh: true`. Different layers move at different rates for depth:

* `[data-hero-scroll]`: `yPercent 0` to `14`, `scale 1` to `1.12`
* `[data-hero-scrim]`: opacity rises by 0.35 (the hero darkens as you leave)
* H1 lines: `yPercent 0` to `-45`, opacity 1 to 0, stagger 0.08, over 10% to 55% of the range (line 1 leaves first)
* Lead and CTAs: `y 0` to `-30`, opacity 1 to 0, over 10% to 45%
* Right stack: `x 0` to `48`, opacity 1 to 0, over 20% to 60%
* Ghost word: `yPercent 0` to `-25`, opacity to 0, over 0% to 70%
* Scroll cue: fades out by 8% of the range

Build the H1 lines' scrub inside the SplitText `onSplit` callback so the scrub is rebuilt after any re-split. Run the entrance only on the first split.

Scroll cue: a 1px by 56px vertical line with the label "Scroll" above it in 12px, tracking 0.12em. The line draws once during the entrance (C3). It is static after that. It must not loop or pulse.

### C6. Ambient drift (optional, one allowed exception to the "no idle motion" rule)

A single, very slow camera drift on `[data-p-drift]`:

```ts
const drift = gsap.to(q("[data-p-drift]"), {
  scale: 1.08, xPercent: -1.2, duration: 28, ease: "sine.inOut",
  yoyo: true, repeat: -1, paused: true,
});
ScrollTrigger.create({
  trigger: root, start: "top bottom", end: "bottom top",
  onToggle: (s) => (s.isActive ? drift.play() : drift.pause()),
});
// start only after the entrance timeline completes
```

Guard it behind `const HERO_AMBIENT = true` in `tokens.ts`. Disable for reduced motion, `navigator.connection?.saveData`, when the tab is hidden, and when the hero is off screen. Log this exception in `AGENTS.md` ("hero ambient drift allowed: one layer, 28s, 3% scale max").

### C7. Quick mode, mobile, and reduced motion

* **Quick mode** (repeat visit in the same session, back and forward, page curtain): the same entrance with `tl.timeScale(3)` so it finishes in about 0.8s. No exposure fade.
* **Below 768px:** use `hero-mobile` art, keep the entrance (shortened to about 1.6s), keep a simplified scroll exit (background `yPercent` plus content fade). No pointer parallax, no ambient drift, no video. Hero text sits low in the frame on a bottom scrim. Buttons are full width. The Safety, Reliability, Performance stack moves below the buttons.
* **Reduced motion:** final state immediately, no scrub, no drift, no video. Content visible.
* **No JavaScript:** everything visible (B2).
* Build it all inside `gsap.matchMedia()` so it reverts and rebuilds when the viewport or preference changes.

### C8. Optional hero video (Geoplex uses a hero video)

Build the component, enabled only when all of these are true: width at least 1024px, not reduced motion, `navigator.connection?.saveData` is false, `effectiveType` is `4g` or unknown, and the hero entrance has finished. Otherwise only the still image is used.

* `<video muted loop playsinline preload="none" poster={hero still}>` with a WebM and an H.264 MP4 source. Budget 2.5 MB each, 1920 by 1080, 24fps, 8 second seamless loop.
* Load it with `requestIdleCallback` after LCP. Crossfade from the still to the video over 1.2s once `playing` fires. Pause when the hero is off screen or the tab is hidden.
* The still image remains the LCP element.

**Prompt to generate the loop (image to video: attach the finished, logo composited hero still):**

```
Animate this exact photograph into an 8 second seamless loop. Keep the woman, her
uniform, the hard hat logo, the orange ear defenders, the radio, the deck railing, and the
platform on the horizon exactly as in the photo. Only add very subtle natural motion:
a gentle sea swell, slow drifting clouds, a faint movement of the chin strap and a
loose strand of hair in a light sea breeze, small flickers of light on the distant
platform. Camera: a very slow 3 percent push in, then ease back to the start frame so
it loops. No new objects, no morphing, no text, no logos, no changes to her face,
no zoom pops. Cinematic, 24fps, 1920 by 1080, warm orange edge light from the left.
```
Verify the first and last frames match before accepting. Check that the hat logo does not warp. If it does, do not use the video.

### C9. Optional depth layer (subject cutout)

If a clean cutout of the hero subject can be made (use `@imgly/background-removal` or `rembg`, verify hair and strap edges at 200%), export `hero-subject-{1280,1920}.webp` with transparency and place it at the identical position and scale as the photo in `[data-hero-subject]`, above the scrim and below the text. It moves with its own depth (C4) and gives a true layered feel. If the edges are not clean, skip this layer. Do not ship a rough cutout.

### C10. Performance and correctness

* `transform` and `opacity` only. `will-change: transform` only while a layer is animating, removed on complete.
* All listeners, quickTo setters, drift tweens, and ScrollTriggers must be created inside `useGSAP` or `gsap.matchMedia` so they revert on unmount. After 20 route changes there must be no leaked triggers. Log `ScrollTrigger.getAll().length` before and after.
* The hero image is the LCP. LCP under 2.5s with the intro enabled. CLS under 0.1. No layout shift when the video loads.
* The hero must re-initialise correctly after navigating away and back, after browser back, and after a hot reload.

---

## PHASE D: CONTENT, CONTACT, AND COMPLIANCE

1. **Email.** Decision from the client: leave the domain unset for now. Remove the hard coded `info@meddyoilandgas.com` default. `COMPANY_FACTS.email = process.env.NEXT_PUBLIC_SITE_EMAIL ?? ""`. When empty, hide every email link and show only the contact form. Update `.env.example` with a comment. Do not invent a domain.
2. **Contact route.** Send real mail through Resend (plain `fetch` to `https://api.resend.com/emails`, key from `RESEND_API_KEY`, recipient from `CONTACT_RECEIVER_EMAIL`, sender from `CONTACT_FROM_EMAIL`). Never return a success message unless the provider returned success.
   * If the env keys are missing, return HTTP 503 with: `Messages cannot be sent from this page yet. Please try again later.` Do not say the inquiry was logged.
   * Keep the honeypot. Add an in-memory rate limit (5 per IP per 10 minutes), server side validation, and a 5000 character message cap. Escape every field in the email body.
   * Success text: `Thanks. We have your message and will reply soon.` Do not promise a reply time.
3. **Claims.** `data.ts` line 96: replace "API-certified equipment" with "oilfield equipment and consumables". Re-run a grep for: `certified`, `API`, `NUPRC`, `ISO`, `Stop Work`, `deep domain`, `rapid`, `compliance`, `guarantee`, `leading`, `best`. Soften each to scope language or remove it, and log the ones that need client approval in `docs/open-questions.md`.
4. **Mission block.** Add a Mission section to Home after the capabilities strip: eyebrow `Our Mission`, a short statement written for Meddy (no Geoplex wording), image `mission-team`. Mark it DRAFT COPY.
5. **QHSE.** Split the page into anchored sections that mirror Geoplex's policy structure: Safety, Quality, Environment, Community. Use only placeholder-safe, non-factual policy language. No certification names.
6. **Service lines.** Decision made: follow the **Geoplex service set** (Phase D2). Remove the old six lines.
7. **Docs honesty.** Rewrite `docs/fidelity-report.md` from measured results (Phase E). Remove any row that you did not measure.
8. **Housekeeping.** Move `files/` contents into `docs/`. Delete `qa/screenshots` from the tree after reviewing them. Add `masters/`, `qa/`, `.vercel`, and `.env*` (except `.env.example`) to `.gitignore`.

---

## PHASE D2: SERVICE SET (follow Geoplex's structure)

Decision: replace the six invented lines with the structure Geoplex uses. Geoplex's Petroleum Resources line is its own subsidiary and does not apply to Meddy, so it is left out.

### Routes, nav, and data

| Route | Title | Notes |
|---|---|---|
| `/services` | Services | Hub with the five lines |
| `/services/well-construction` | Well Construction Services | |
| `/services/oil-field-services` | Oil Field Services | One page with three anchored sections (below) |
| `/services/integrated-services` | Integrated Services | |
| `/services/fpso-and-vessel-services` | FPSO & Vessel Services | |
| `/services/power` | Power | |

`Oil Field Services` sections, each with its own anchor, image, and "what we do" list:
1. `#wireline-slickline-well-testing`: Electric Wireline, Slickline and Well Testing
2. `#drilling-and-engineering`: Drilling and Engineering
3. `#pressure-pumping-and-completion`: Pressure Pumping and Completion

Rebuild `SERVICES_DATA` in `src/lib/data.ts` around these five lines, with `sections` for Oil Field Services. Update every place that reads it: Header dropdown (the Oil Field Services entry shows its three sections as sub items), mobile menu accordion, Home Services rows, the capabilities strip (five text labels: Well Construction, Oil Field Services, Integrated Services, FPSO & Vessel, Power), Footer, sitemap, JSON-LD, `generateStaticParams`, metadata, and keywords in `layout.tsx`.

**Old URLs:** add permanent redirects in `next.config.ts` so nothing breaks:

| Old | New |
|---|---|
| `/services/drilling-support` | `/services/oil-field-services#drilling-and-engineering` |
| `/services/well-construction` | stays |
| `/services/wireline-intervention` | `/services/oil-field-services#wireline-slickline-well-testing` |
| `/services/engineering-services` | `/services/oil-field-services#drilling-and-engineering` |
| `/services/procurement-supply` | `/services` |
| `/services/pipeline-facilities` | `/services` |

Remove Procurement and Pipeline content everywhere (Home, Projects page, QHSE, About, search index).

### Copy rules (important)

* Take the **subject matter and structure only** from Geoplex. Do not paste, lightly reword, or mirror any Geoplex sentence, bullet, tagline, or heading wording beyond the service names above. Write each page from scratch for Meddy. Read `docs/content-inventory.md` for what each line covers and describe it in your own words.
* Each service page: hero with breadcrumb, a plain language overview, a "What we do" list, a "Where it applies" list, an enquiry button, and a next service link.
* **No facts that are not supplied.** No equipment lists, fleet or vessel counts, fields, rigs, clients, certifications, or years. Phrase scope as "we can support" and "we work with operators to", not "we own" or "we have completed".
* Mark every service page `DRAFT COPY` in an HTML comment and in `docs/open-questions.md`: **Meddy may not offer all five lines, and Power and FPSO & Vessel in particular need the client's confirmation before launch.** Ask in `open-questions.md` whether each should stay.
* Banned word list and no dashes still apply. Update the hero lead paragraph so it matches the five lines (no mention of Procurement, Pipeline, or "asset maintenance").
* Services images are the eight in A1. The Home Services preview uses `-preview`, detail heroes use `-hero`, cards use `-thumb`. Oil Field Services sections use `service-wireline-testing`, `service-drilling-engineering`, and `service-pressure-pumping`, and the hub card and page hero use `service-oilfield`.

---

## PHASE D3: REAL SEARCH

Replace the placeholder search with a working site search.

### What it searches
A static index built from the real content of the site only. Never index invented text. Sources:
* Pages: Home, About, Services hub, Safety and Quality (and its Safety, Quality, Environment, Community anchors), Projects, Careers, Contact, Privacy
* Each service line, and each Oil Field Services section, with title, short summary, and the "What we do" items
* Contact details that exist (address, email when set)

Generate it at build time with `scripts/build-search-index.mjs` into `src/lib/search-index.json`, reading from `data.ts` and a small `src/lib/pages-index.ts` that lists the static pages and anchors. Each entry: `id`, `title`, `section` (for grouping), `url` (with hash if any), `summary`, `keywords`, `body`. Add the build step to `npm run build` and `npm run dev` (predev).

Engine: use `minisearch` (verify the current version, it is small and MIT) with `prefix: true`, `fuzzy: 0.2`, and field boosts (`title` 5, `keywords` 3, `summary` 2, `body` 1). Load the index lazily the first time the search opens, so it costs nothing on first paint. Add synonyms in `keywords`: for example wireline = cable, slickline = well intervention, well testing = production testing, FPSO = floating production, power = electricity and gas power, safety = HSE, QHSE, careers = jobs, vacancies, contact = address, phone, email, location.

### UI (command palette style)
* Opens from the header search button, from the mobile menu, and with `Ctrl+K` or `Cmd+K`. `Escape` closes it. `/` also opens it when not typing in a field.
* Desktop: a centred panel, 640px wide, top at 12vh, navy surface, 2px radius, hairline border, no shadow glow. Mobile: a full screen sheet with the input pinned at the top.
* Input is 56px high, 16px text (so iOS does not zoom), clear button, `autofocus`, `inputmode="search"`.
* Empty state: "Popular" list of the five service lines and Contact.
* Results are grouped (Services, Pages, Safety and Quality) with the matched text highlighted, a one line summary, and the destination path. Max 8 results, show all groups.
* No results: "Nothing found for 'term'", suggestions, and a Contact button.
* Debounce 120ms. Search is case and accent insensitive.
* Keyboard: arrows move the selection, `Enter` opens it, `Tab` stays inside the panel (focus trap), `Home` and `End` jump.
* Navigation uses `AppLink`, so the page curtain plays, and the palette closes first.
* Accessibility: `role="dialog"` with `aria-modal`, the input uses the combobox pattern (`role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`), results use `role="listbox"` and `role="option"`, live region announces "N results". The close button has an `aria-label`. Focus returns to the trigger on close. Body scroll locked and `lenis.stop()` while open (always restored).
* Motion: open in 280ms (backdrop opacity, panel `y 12` to `0` and opacity), results fade in with a 30ms stagger capped at 8 items, close in 160ms. Reduced motion: opacity only. All through GSAP or CSS transforms, no blur, no glow.
* No analytics and no external requests.

### Search QA
Tests (Playwright): "wireline" finds Oil Field Services (wireline section), "FPSO" finds FPSO & Vessel Services, "safety" finds the QHSE page, "careers" finds Careers, a misspelling like "wirelin" still finds wireline, a nonsense word shows the empty state, `Ctrl+K` opens and `Escape` closes with focus restored, the whole flow works with the keyboard only, and on a 390px viewport.

---

## PHASE E: QA AND EVIDENCE

Required, in this order:

1. `npm run build` with zero errors and zero type errors. `npm run lint` clean.
2. `npm run qa:images` passes (A4).
3. **Hidden content check (Playwright, every route):** wait 6 seconds after load, then assert that no element with `[data-reveal]` has `visibility: hidden`, `opacity: 0`, or a transform that places it outside its container. Run it after a fresh load, after a client navigation through the curtain, and after browser back. This catches the "content stays hidden after navigation" class of bug.
4. **Leak check:** navigate between all pages 20 times, then log `ScrollTrigger.getAll().length` and the count of GSAP tweens. They must return to their baseline.
5. Playwright recordings: the intro on a slow 3G profile and on a warm cache, the hero entrance, a full Home scroll, pointer parallax, a page transition, the hamburger (including a rapid double tap), and the same with `reducedMotion: "reduce"`.
6. Timing table for each recording against Sections B5, C3, and the earlier motion spec, within 50ms.
7. Screenshots at 320, 390, 768, 1024, 1440, 1920, and 2560. Diff the 1440 hero against the oilrig reference for layout and type scale, and list the real differences.
8. Lighthouse (mobile, throttled) and axe results.
9. A list of anything marked `CANNOT VERIFY`.

---

## ACCEPTANCE

| Check | Pass condition |
|---|---|
| Navigation | Every nav link loads without error from every starting point on dev and production. `qa/nav-report.json` is clean. Error and loading boundaries exist. |
| Images | None of the listed bad images remain. No text in any image. No "Global Solutions". Logo composites follow Phase A2. Every file referenced, none duplicated. |
| Reveal gate | Nothing animates behind the intro or the curtain. Failsafe clears hidden content. |
| Text reveal | A true masked line reveal on every headline, split after fonts load, re-split on resize |
| Page transition | A curtain on every internal link, back and forward safe, never stuck, content visible after every navigation |
| Preloader | Waits for the hero image, never truncates the lift on a slow network, scroll locked, skippable |
| Hamburger | The X crosses exactly at the centre. Panel animates open and closed. Focus trap, `inert`, Escape, focus return. |
| Header | 80 and 64px, hide on scroll down, sharp retina logo |
| Hero | Matches the reference (sentence case H1, no box). Entrance, pointer parallax, scroll exit, optional drift, optional video, optional cutout, all as specified. Quick, mobile, and reduced motion modes. No leaks. |
| Services | The five Geoplex-structure lines, old URLs redirect, no Procurement or Pipeline content left, no copied Geoplex wording, every page marked DRAFT COPY |
| Search | Real search per D3, keyboard and screen reader accessible, index built from real content, all D3 tests pass |
| Contact | Real delivery or an honest error. No false success. No invented domain. |
| Claims | No unverified certification or capability claims |
| Docs | Fidelity report rewritten from measured data |
| Performance | LCP under 2.5s with the intro, CLS under 0.1, 60fps hero scroll |

Add every correction I make from now on as a one line rule in `AGENTS.md`.
