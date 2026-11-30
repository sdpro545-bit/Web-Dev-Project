# Afroportico Integrated Services Limited: Antigravity Fix Pack

Paste or attach this whole file to Antigravity together with the project folder. Work through the parts in order. After every part, run `npx tsc --noEmit` and `next build`, and fix anything that breaks before moving on.

Stack: Next.js 15 (App Router), React 19, Tailwind v4, GSAP (ScrollTrigger, CustomEase), Lenis.

Brand tokens (do not change): navy `#04374D`, deep navy `#022636`, teal `#2BC194`, teal hover `#4FD6AE`, teal ink `#087A5E` (text on light), page bg `#EEF3F5`, body text `#3D5A68`, font Plus Jakarta Sans.

---

## 0. Order of authority and ground rules

1. The client's verified facts in `content/site.ts` and `docs/provenance.md` win over everything.
2. This file wins over `Afroportico_Master_Build_Prompt.md` where they conflict (Part 7 lists the corrections).
3. Never invent facts. If something is not verified, use a labelled placeholder with `status: "pending"` and hide it in production.
4. ladoxeng.com is a structure and tone reference only. Never copy its company name, year, stats, clients, phone, email, address or social links.
5. Do not change layout, approved copy or brand tokens unless a task below says so.
6. Animate only `transform`, `opacity` and `clip-path`. Respect `prefers-reduced-motion`. Content must be visible if JavaScript fails.
7. Copy style: no em dashes, no en dashes, no spaced hyphens in site copy.

---

## 1. Audit summary (what is wrong in the current zip)

The project type-checks and builds. The errors are runtime, content and image problems.

### Content
1. Hero slides 2 and 3 in `content/site.ts` have the same eyebrow, title, description and button as slide 1. `Hero.tsx` also ignores `slide.title` and hardcodes the headline, so the text never changes between slides.
2. `whoWeAreContent` Mission, Vision and History are all set to `"approved"`, and Vision and History contain invented claims ("Nigeria's foremost multi-disciplinary engineering contractor", "Established in Warri..."). They must be `pending` (Vision, History) and `draft` (Mission).
3. `companyStats` contain made-up target numbers (99, 98, 95). They are correctly hidden while `pending`. They must stay hidden until the client supplies real figures.

### Images (all in `/public/images`)
4. Other-company branding appears inside images. The vessel hull in `industry-infra.jpg` reads "MEDDY GLOBAL SOLUTIONS LTD". The coveralls in `project-5.jpg` and the blueprint title block in `project-6.jpg` appear to carry the same name, and an "MG" emblem appears on some machinery and boxes. Verify each image at 200% zoom.
5. Duplicate shots: pipeline sunset (`hero-2`, `service-oil-gas`), warehouse (`project-3`, `service-facility`), woman at workstation (`project-4`, `service-mechanical`), welding (`service-electrical`, `who-we-are-small`).
6. Wrong subjects for their slots: `industry-fmcg` is a CAD screen, `industry-oilgas` is a container port, `service-electrical` is welding.
7. Off-palette colour: yellow boxes, orange coveralls, saturated blue ship.
8. Heavy and badly shaped files: `faq-side.png` 1.9 MB, `hero-1.png` 2.3 MB, `who-we-are-main.png` 2.3 MB. `hero-2` and `hero-3` are portrait (896x1200) but used in a wide hero.

### Code and animation
9. 12 invalid GSAP eases written as `ease: "cubic-bezier(...)"` (in `ScrollAnimationProvider.tsx`, `ProcessSteps.tsx`, `MobileNav.tsx`, `Hero.tsx`). GSAP ignores these without CustomEase and warns in the console.
10. CSS keyframes used but never defined: `marquee` (Trusted-by strip will not scroll), `scaleX` (preloader bar, mobile nav underline), `fadeIn` (Who We Are tab content). Only `glassyFade` exists.
11. In `ScrollAnimationProvider.tsx` the cleanup `return () => {...}` sits inside a `setTimeout` callback, so it never runs and `ctx.revert()` is never called on route change. Reveal elements also only become hidden after about 100 ms, so content flashes before it animates.
12. Hero parallax: the image wrapper is `h-[120%] -top-[10%]` and then moves `yPercent: 12`, which should expose a strip of empty navy at the top while scrolling.
13. `TypingEyebrow` blanks its text after hydration (flash and layout shift) and retypes identical text on every slide.
14. Hero has no pager, no progress indicator and no manual controls.
15. Preloader mounts after hydration, so the page flashes before the curtain appears.
16. Custom cursor has no `cursor: none` (double cursor) and a CSS transition on width and height fights the GSAP tween.
17. `noindex` is on while the domain is pending. This is intended, but it must be removed at launch.

---

## 2. Fix tasks

### 2A. Easing
- Create `src/utils/motion.ts` that registers `CustomEase` once and creates two tokens:
  - `CustomEase.create("out", "0.16, 1, 0.3, 1")` for entrances and reveals
  - `CustomEase.create("inout", "0.65, 0, 0.35, 1")` for transitions and wipes
- Import that file wherever GSAP is used.
- Replace every `ease: "cubic-bezier(...)"` with `"out"` or `"inout"`. Run `grep -rn 'ease: "cubic-bezier' src` and confirm zero results. No GSAP warnings in the console.

### 2B. Keyframes
Add to `globals.css`:
```css
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes scaleX { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
}
```
Verify with test logos that `TrustedBy` scrolls and pauses on hover, the preloader bar fills, the mobile nav active underline draws, and Who We Are tab content fades.

### 2C. Scroll provider lifecycle
- Create the `gsap.context(() => {...}, containerRef)` synchronously in the effect, not inside `setTimeout`.
- Return one real cleanup from the effect that: removes listeners, removes the ticker callback, destroys Lenis, reverts split text, calls `ctx.revert()`.
- Remove the flash: in `layout.tsx` add a tiny inline script that adds class `js-ready` to `<html>`. Hide reveal elements with CSS only under `.js-ready .reveal-*`. Without JavaScript everything stays visible.
- Call `ScrollTrigger.refresh()` after `document.fonts.ready`. Re-split titles on resize and after fonts load.
- On route change: kill all triggers, revert split text, scroll to top, then run the page fade.

### 2D. Hero content
- `Hero.tsx` must render `slide.eyebrow`, `slide.title` (with `slide.highlight` as a teal span), `slide.description` and `slide.primaryCta` from `content/site.ts`. Remove the hardcoded headline.
- Rewrite `heroSlides` slides 2 and 3 with distinct copy. Use only the four confirmed services. Suggested draft copy (mark `status: "draft"`):
  - Slide 1: eyebrow `INNOVATIVE ENGINEERING, RELIABLE DELIVERY`, title `Welcome to Afroportico Integrated Services Limited`, highlight `Afroportico Integrated Services`, CTA `Our Services` to `/services`.
  - Slide 2: eyebrow `MECHANICAL AND OIL AND GAS`, title `EPC Delivery Across Mechanical, Oil and Gas`, highlight `Mechanical, Oil and Gas`, description about upstream and downstream EPC, HVAC, electrical, equipment supply and site maintenance, CTA `Explore Projects` to `/projects`.
  - Slide 3: eyebrow `POWER AND FACILITY MANAGEMENT`, title `Reliable Power and Facility Management`, highlight `Power and Facility Management`, description about switchgear, cell site upkeep, generators and planned maintenance, CTA `HSE and Compliance` to `/compliance`.
  - Do not add claims such as "leading", "foremost", years or numbers.

### 2E. Pending content
- In `whoWeAreContent`: `missionTab.status = "draft"`. Set `visionTab` and `historyTab` back to `"pending"` with content `[VISION_STATEMENT]` and `[HISTORY_TEXT]`, and hide both tabs in production. Remove the invented sentences.
- Keep `companyStats`, `clientLogos`, `socialLinks`, `yearFoundedBadge` pending and hidden.
- Update `scripts/audit-content.js` so `npm run content:audit` fails the production build if any `pending` field is rendered, or if any field is `approved` without a confirmation noted in `docs/provenance.md`.

### 2F. Images
Follow Part 6. Summary of what must be true when finished:
- No other company's name, logo, vessel name or lettering in any image (check at 200% zoom).
- No duplicate shots. Every slot has a unique subject that matches the slot.
- One shared navy and teal grade, no yellow, orange, red or saturated blue.
- WebP only, each file under 300 KB, correct sizes, 24 px blur placeholders, only the first hero image preloaded.
- Update `docs/replace-with-real-photos.md` and keep every generated image marked `illustrative: true`.

### 2G. UI details
- `TypingEyebrow`: render the full text on the server and reveal it with a clip-path or width wipe. No blanking, no layout shift. Add `aria-label` with the full text. Do not retype identical text.
- Preloader: render the overlay in the server HTML with inline critical CSS so the page never flashes first. Use an off-white (`--bg`) surface so the logo's navy half is visible. Skip on click, tap, Escape or Enter, and on repeat visits in the same session.
- Custom cursor: add `cursor: none` only under `(pointer: fine) and (hover: hover)`, remove the CSS width and height transition, keep GSAP `quickTo`, disable for reduced motion.
- Hero parallax: wrapper `h-[115%]` with `top: -7.5%` and a maximum `yPercent` of 6, so no edge is ever exposed. Test at 360, 768, 1440 and 2560 px.

### 2H. Release checks (all must pass)
- `grep -rniE "ladox|1991|ikeja|amore|meddy" src content docs README.md MOTION.md` returns nothing, and no image contains foreign lettering.
- No console warnings (GSAP or hydration).
- Lighthouse mobile performance above 90, CLS below 0.05.
- Keyboard navigation and reduced-motion paths tested.
- `MOTION.md` and `docs/fidelity-report.md` describe only what is actually implemented.

---

## 3. Hero rebuild (robust and dynamic)

Rebuild `Hero.tsx` as a controllable cinematic slider. Keep the current look: rounded 28 px navy panel, teal pill CTA, bottom focus bar. Use the `out` and `inout` tokens, one master timeline per slide, and a reduced-motion fallback.

**Structure**
- Slides come from `heroSlides`. Eyebrow, title with teal highlight, description, CTA and image all change per slide.
- Keep all three images mounted for instant cross-fade. Only slide 1 is `priority`.

**Intro (first load per session, after the preloader)**
- Panel scales 1.08 to 1 while its clip-path insets from full bleed to the rounded panel (1.1 s, `out`).
- Headline lines rise from line masks (`yPercent` 110 to 0, stagger 0.09). The highlighted words draw a teal underline (`scaleX` 0 to 1). Eyebrow slides in, description rises with a 6 px blur-out, then the CTA and bottom bar.

**Slide transition (a timeline, never an unmount flash)**
- Out: current lines go `yPercent` -110 (0.4 s, `inout`, stagger 0.05). Description and CTA fade up 12 px.
- Image: the next image wipes in from the right (`inset(0 0 0 100%)` to `inset(0)`, 1.0 s, `inout`) while scaling 1.12 to 1. The old image drifts -4% on x and dims.
- In: new lines rise, the highlight underline redraws, then description and CTA appear.
- Use a lock so rapid clicks queue the next slide instead of breaking the timeline.

**Depth**
- The active image does a slow Ken Burns zoom (1 to 1.06 over the slide duration, linear), reset on change.
- Desktop pointer parallax: image moves up to 14 px and a faint teal radial glow follows the cursor via `quickTo`. Off on touch and reduced motion.
- Scroll scrub: panel scales 1 to 0.95 with radius 28 to 40 px, image parallax `yPercent` 0 to 6, text block rises 40 px and fades to 0.4 opacity. No gap exposed.

**Controls**
- Real buttons: numbered pager (01, 02, 03) in the bottom bar, each with a 2 px teal progress line (`scaleX` 0 to 1 over the 6 s autoplay), prev and next arrow chips (48 px circles, previous white, next teal), swipe on touch, keyboard arrows. `aria-label="Show slide n of 3"` and a polite `aria-live` region for the headline.
- Autoplay 6 s. Pause on hover, focus, hidden tab and while dragging. Reduced motion: autoplay off, 200 ms cross-fade only.

**Decor (restrained)**
- A faint line grid (6% white) parallaxed by the pointer behind the text.
- Stat chips only if approved. Skip while stats are pending.

**Performance**
- Remove `will-change` on complete. LCP under 2.5 s. Test at 360, 768, 1440 and 2560 px.

---

## 4. Site-wide Apple-level motion

Use the `out` and `inout` tokens from 2A. Entrances 0.8 to 1.2 s, hovers about 0.3 s. Everything below runs inside `gsap.matchMedia()` with a reduced-motion branch.

**Text reveal**
- `.reveal-title`: masked line reveal (each line wrapped in `overflow: hidden`, inner span `yPercent` 110 to 0, stagger 0.07 to 0.08), trigger `top 88%`, once.
- Eyebrows `.reveal-fade`: fade plus letter-spacing tightening 0.16em to 0.08em.
- Body `.reveal-body`: fade, 16 px rise, 6 px blur to 0.
- Cards `.reveal-stagger`: 40 px rise, stagger 0.1.

**Scroll**
- Lenis duration about 1.2, synced with ScrollTrigger, paused while the mobile menu is open, anchor links use `lenis.scrollTo` with an 88 px offset.
- Section images (`.reveal-image-clip`): clip-path `inset(12% round 28px)` to `inset(0 round 28px)` with an inner scale 1.08 to 1, scrubbed (0.6).
- Process steps: progress line scrubs `scaleX`, numbers fade and rise.
- Stats counters (approved numbers only): count up over 1.6 s.
- Ghost marquee: horizontal movement linked to scroll, skew -2 to 2 deg from scroll velocity.
- Dark services section: on desktop, pin and scrub the cards horizontally. On mobile, native swipe.
- Header: hides on scroll down, returns on scroll up (0.4 s), pill shrinks slightly after 30 px.
- Route change: 350 ms fade and slide, reset to top.

**Hamburger and mobile menu**
- Button morphs into an X in 400 ms (`out`): top bar rotates +45 deg, bottom -45 deg, press scale 0.92, magnetic hover on desktop only.
- Overlay: clip-path circle expands from the button (`circle(0px at calc(100% - 44px) 40px)` to `circle(150% at ...)`, 0.9 s), closes in reverse in 0.6 s. Use one reversible GSAP timeline.
- Links: each in an `overflow: hidden` mask rising from `yPercent` 110, stagger 0.07, starting at about 40% of the overlay expansion. Index numbers 01 to 05 fade in. Active link has a teal underline that draws left to right. Hovering one link dims the others to 40% opacity.
- Footer CTA, phone and address fade up last. Lock body scroll and Lenis, trap focus, close on Escape and on route change, return focus to the button, keep `aria-expanded` in sync. Button is 48 by 48.

**Micro-interactions**
- Pill buttons: arrow chip rotates 45 deg and label shifts 4 px on hover, press scales 0.97.
- Cards: 4 px lift, teal border glow, image zoom 1.04 inside the frame. Hover effects only where `(hover: hover)`.
- Industries rows: preview thumbnail follows the cursor (lerp 0.12) with a clip-path reveal, desktop only.
- FAQ: `grid-template-rows` accordion, plus icon rotates 45 deg, answer fades in.

**Banned**
- Idle pulse, float, bounce or glow loops. Particle fields. Scroll hijack. Fake loaders. The same fade-up on everything.

---

## 5. Content parity with ladoxeng.com

Match the structure and content pattern only, with Afroportico's own facts.

1. **Header**: Home, About Us, Our Service, Projects, Compliance (dropdown with HSE Policy Statement), Contact Us, plus a Get a Quote pill to `/contact-us?subject=quote` and the Afroportico phone link on desktop.
2. **Hero**: eyebrow `INNOVATIVE ENGINEERING, RELIABLE DELIVERY`, H1 `Welcome to Afroportico Integrated Services Limited`, one paragraph covering Engineering, Procurement and Contracting across Mechanical, Electrical, Refrigeration and Air-Conditioning, Facility Management and Telecoms, button `Our Services`. Three rotating images (see 2D for slides 2 and 3).
3. **Who We Are**: eyebrow `Who We Are`, statement `Engineering excellence with Nigerian roots.` Do not add "since 1991". Use "Since [YEAR_FOUNDED]" only after the client confirms it. Three stat cards (Completion Rate, Client Satisfaction, Cost Efficiency) with values `[PENDING_STAT_1..3]`, hidden until real figures arrive.
4. **Services**: label `// Services`, H2 `Engineering Nigeria's Industries with International Standards and HSE Excellence`. Four tabs: Mechanical, Oil and Gas Service, Facility Management Service, Electrical / Telecommunications, each with image, short paragraph and three bullets.
5. **Industries**: label `// Industries`, H2 `Discover the Industries we serve`. Four items: Oil and Gas, Manufacturing and FMCG, Telecoms and Power, Public Sector and Infrastructure, each with one sentence and a hover image.
6. **Trusted by**: heading `Trusted by leading brands`, infinite auto-scrolling marquee, pause on hover, greyscale to colour on hover. Data in `clientLogos[]`, empty and hidden until approved logos with permission are supplied. Never use another company's logos.
7. **Projects**: label `// Projects`, H2 `From Blueprint to Breakthrough: Our Proven EPC Solutions`. Filters: All, Electrical, Facility Management, Mechanical. Lightbox. Target about 8 Electrical, 6 Facility Management, 4 Mechanical images, all marked illustrative until real photos exist.
8. **Footer**: logo, one-sentence blurb, LinkedIn and Facebook icons (links pending), columns Company, Resources, Get in touch (phone, email when the domain exists, Warri address), bottom bar `© [current year] Afroportico Integrated Services Limited. All rights reserved.` with Privacy Policy and Terms of Service.
9. **Meta**: title `Innovative Engineering, Reliable Delivery`, description built from the services line, `og-image.png` from Afroportico.

---

## 6. Images

### 6A. Pipeline (follow this order)
1. Generate each image with the style lock below. Tell the model to leave a plain, flat, unmarked chest patch, hard hat front and back panel. Image models cannot draw a logo accurately, so never ask for one.
2. Composite the real `logo-mark.png` onto garments with `sharp` or a canvas script (perspective and shadow matched to the fabric folds, `multiply` or `soft-light` at about 90% opacity, subtle thread texture). On navy fabric, place the logo on a white or off-white badge so the unaltered logo keeps its colours.
3. Zoom to 200% on every image. Reject any frame with lettering, extra marks, another company's name, a warped or doubled logo, bad hands or a merged hard hat.
4. Run `scripts/brand-style-lock-grade.js` (or equivalent) for the shared navy and teal grade.
5. Export WebP, under 300 KB each. Save prompt, model name, date and seed in `docs/provenance.md`.

### 6B. Style lock (prefix for every image prompt)
```
BRAND STYLE LOCK: Afroportico Integrated Services Limited (Warri, Delta State, Nigeria).
Industry: engineering, procurement and contracting (mechanical, oil and gas, HVAC and refrigeration, electrical, telecoms, facility management).

PALETTE (grade the whole image to this):
- Deep navy #04374D (shadows, steel, PPE, dusk sky)
- Darker navy #022636 (deepest shadows, vignette)
- Turquoise #2BC194 (single accent: PPE trim, indicator lights, glow)
- Light tint #EEF3F5 and white (highlights, daylight)
No orange, no yellow, no red, no saturated blue.

PEOPLE: Nigerian engineers and technicians, accurate dark skin tones with correct highlights, natural expressions, mid task, correct PPE (navy coveralls with teal reflective trim, white or navy hard hats, safety glasses, gloves, boots). Plain flat unmarked chest patch and plain hard hat front.

LOOK: photorealistic editorial photography, 35mm or 50mm, shallow depth of field, soft natural tropical light, real textures, subtle film grain, cool desaturated grade with navy shadows.

NEGATIVES: no text, no lettering, no logos, no brand names, no signage, no watermarks, no other company names, no orange, yellow or red tones, no cartoon or 3D-render look, no distorted hands or faces, no stock-photo smiles, no clutter.
```

### 6C. Per-image briefs and sizes
Generate at 2x where possible, export at the sizes below as WebP under 300 KB.

| File | Size (px) | Brief (add after the style lock) |
|---|---|---|
| `hero-1` | 2400x1350 | Three Nigerian engineers reviewing plans on an oil and gas site at blue hour. Subject in the right 55%, calm dark negative space on the left. |
| `hero-2` | 2400x1350 | Pipeline and valve manifold at dusk, teal-tinted sky, leading lines to the right. Left side dark and calm. |
| `hero-3` | 2400x1350 | Power generator and switchgear room, technician checking a panel, teal indicator lights. Subject on the right. |
| `who-we-are-main` | 1200x1500 | Site lead in a navy hard hat holding a tablet, industrial plant behind, soft rim light. |
| `who-we-are-small` | 800x1000 | Close-up of gloved hands with a torque wrench on a pipe flange, shallow depth of field. |
| `service-mechanical` | 900x1200 | Technician servicing an industrial chiller or cold-room compressor. |
| `service-oil-gas` | 900x1200 | Upstream manifold and pipework, close and graphic, teal valve handles. (Different from hero-2.) |
| `service-facility` | 900x1200 | Facility engineer inspecting a plant room with an air handling unit, clean and tidy. |
| `service-electrical` | 900x1200 | Technician at an MV/LV switchboard with a cell-site tower softly out of focus. |
| `industry-oilgas` | 1200x900 | Rig or flare stack silhouette at dusk, navy and teal sky. |
| `industry-fmcg` | 900x1200 | Clean food-grade production line with industrial refrigeration pipes, no labels on packaging. |
| `industry-power` | 900x1200 | Telecom tower and battery cabinet at a remote cell site at dawn. |
| `industry-infra` | 900x1200 | Public infrastructure site with an engineer and a surveyor in daylight. No vessels, no signage. |
| `project-1` to `project-6` | 900x1200 each | 1 refrigeration plant, 2 pumping and manifold station, 3 diesel generator installation, 4 central AC retrofit with ducting, 5 cell-site solar-hybrid and batteries, 6 plant maintenance team. Distinct angle and subject each, no repeats of other slots. |
| Extra gallery images | 900x1200 each | About 12 more across Electrical, Facility Management and Mechanical, each a unique subject. |
| `faq-side` | 1600x900 | Safety officers holding a toolbox talk on site, calm and professional. |
| `og-image` | 1200x630 | Navy `#04374D` background with the logo centred (about 28% of height) and a faint engineering grid. Add the text `Engineering, Procurement and Contracting` in the design tool in Plus Jakarta Sans, not in the image generator. |
| `logo-mark` | 1200x636 transparent PNG | Re-export from the original logo file. Never AI-generate it. |
| `logo-on-dark` | 1200x636 transparent PNG | Version with the navy half lightened to `#E4EEF2` for dark sections. |
| Favicons | 16, 32, 180, 192, 512 square | Arch mark only, centred, 12% padding. |
| Illustrations | about 600x400 SVG, 2 files | Line-art air-conditioning unit and industrial facility for Who We Are, navy with teal accents. |

### 6D. Honesty rules
- All generated people and scenes are illustrative. No names or job titles on faces. Never label an image as a specific completed project.
- Alt text describes the scene, never an invented identity.
- Every swap to a real photo must be a one-line change in `content/site.ts`.

---

## 7. Corrections to `Afroportico_Master_Build_Prompt.md`

Apply these edits to the master prompt (the rest stays as written).

- **2.3 Leakage ban**: also ban "Meddy", "Meddy Global Solutions", "MG" emblems and any other company name, logo, vessel name or lettering visible inside generated or sourced images. Check every image at 200% zoom. Do not use round placeholder stats that mimic Ladox's (95, 95, 20).
- **2.2 and 7.1 Pending**: Mission is `draft`. Vision, History, stats, social links, client logos and testimonials stay `pending` and hidden. No invented claims such as "foremost", "leading" or "established in...". The content audit fails the build if a pending field renders, or if a field is `approved` without a client confirmation logged in `docs/provenance.md`.
- **8.1 and 10.2 Hero**: replace "Copy stays fixed across slides" with: copy changes with each slide (slide 1 company welcome, slide 2 Mechanical and Oil and Gas EPC, slide 3 Power, Facility Management and HSE), using only the four confirmed services. Replace the 10.2 slider spec with Part 3 of this file.
- **9 Imagery**: every slot gets a unique subject that matches the slot. One shared navy and teal grade with no yellow, orange, red or saturated blue. Export WebP or AVIF only (hero 2400x1350, cards 900x1200, under 300 KB). Never ship PNG photos. Add: image models often invent text and logos, so reject any frame with lettering, marks or a brand other than Afroportico.
- **10 Motion**:
  - GSAP does not accept `cubic-bezier()` strings. Use the two CustomEase tokens only.
  - 10.1: the preloader overlay is in the server HTML (no flash) on an off-white surface.
  - 10.7: the rule "No cursor followers, no magnetic buttons" conflicts with the build's custom cursor. Amend to: a desktop-only 12 px teal dot cursor is allowed, with `cursor: none` under `(pointer: fine) and (hover: hover)`, disabled for reduced motion. Magnetic buttons are allowed only on the hamburger button, desktop only.
  - 10.12: keep the ban on idle pulse. Remove the blinking typing cursor from the eyebrow.
  - Every keyframe used in a Tailwind `animate-[name_...]` class must exist in `globals.css`. Cleanup functions are returned from the effect, never from inside `setTimeout`.
- **14 and 15 Release gates**: add the grep gate, console gate, image gate and docs-truth gate from 2H. Launch note: remove `noindex` and the robots `Disallow`, set `NEXT_PUBLIC_SITE_DOMAIN`, verify SPF and DKIM.

---

## 8. Client to-do (cannot be invented)

Year founded, CAC RC number, real project stats (completion rate, client satisfaction, cost efficiency), approved client logos with permission, real project and team photos, mission, vision and history text, LinkedIn and Facebook links, WhatsApp number, domain name and email.

---

## 9. Final report format

When finished, reply with: what was fixed (by task letter), what could not be fixed and why, the grep and Lighthouse results, a list of images replaced, and a list of fields still pending.
