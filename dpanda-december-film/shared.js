export function clamp(v, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

export function norm(t, start, end) {
  if (end <= start) return t >= end ? 1 : 0;
  return clamp((t - start) / (end - start), 0, 1);
}

export function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

export function easeOutBack(x) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

export function easeInOutSine(x) {
  return -(Math.cos(Math.PI * x) - 1) / 2;
}

const SPARKLES = Array.from({ length: 28 }, (_, i) => {
  const seed = (i * 9301 + 49297) % 233280;
  const r1 = seed / 233280;
  const r2 = ((seed * 7 + 13) % 233280) / 233280;
  const r3 = ((seed * 13 + 31) % 233280) / 233280;
  return {
    x: 40 + r1 * 1000,
    y: 40 + r2 * 1160,
    size: 6 + r3 * 12,
    speed: 18 + r2 * 26,
    phase: r1 * Math.PI * 2,
  };
});

export function buildStage(root) {
  root.innerHTML = `
    <div class="stage">
      <div class="dot-grid"></div>

      <div class="hero-layer" id="heroLayer">
        <img class="hero-img" src="assets/dpanda-december.jpg" alt="dPanda December Hero" />
      </div>
      <div class="hero-feather-top" id="heroFeather"></div>

      <div class="golden-aura" id="goldenAura"></div>
      <div class="golden-arc" id="goldenArc"></div>

      <div class="coin-pulse" id="pulseBtc" style="left:245px; top:688px; width:82px; height:82px;"></div>
      <div class="coin-pulse" id="pulseSol" style="left:495px; top:990px; width:88px; height:88px;"></div>
      <div class="coin-pulse" id="pulseUsdt" style="left:858px; top:1012px; width:86px; height:86px;"></div>

      <header class="topbar" id="topbar">
        <div class="brand-lockup">
          <div class="brand-badge">
            <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
              <circle cx="10" cy="10" r="5" fill="#111827"/>
              <circle cx="26" cy="10" r="5" fill="#111827"/>
              <circle cx="18" cy="19" r="11" fill="#ffffff"/>
              <ellipse cx="13.5" cy="17.5" rx="3" ry="3.6" fill="#111827"/>
              <ellipse cx="22.5" cy="17.5" rx="3" ry="3.6" fill="#111827"/>
              <circle cx="13.5" cy="17" r="1.1" fill="#ffffff"/>
              <circle cx="22.5" cy="17" r="1.1" fill="#ffffff"/>
              <ellipse cx="18" cy="21.5" rx="2.4" ry="1.6" fill="#111827"/>
              <path d="M15.5 24.2C16.5 25.5 19.5 25.5 20.5 24.2" stroke="#111827" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
          </div>
          <span class="brand-name">dPanda.ng</span>
        </div>
        <div class="brand-url">www.dpanda.ng</div>
      </header>

      <div class="headline-wrap">
        <div class="h1-top" id="h1Top">Welcome to</div>
        <div class="h1-december" id="h1Dec">December.</div>
        <p class="subcopy" id="subcopy">
          Shout out to all those who patronised/rep the brand.<br/>
          Thank you for trusting us.
        </p>
      </div>

      <div class="sparkle-layer" id="sparkleLayer"></div>

      <footer class="footer-bar" id="footerBar">
        <div class="cta-pill" id="ctaPhone">
          <span class="cta-icon">WA</span>
          <span>07052367655</span>
        </div>
        <div class="cta-pill" id="ctaSocial">
          <span class="cta-icon">IG</span>
          <span>dpanda1.ng</span>
        </div>
      </footer>
    </div>
  `;

  const sparkleLayer = root.querySelector('#sparkleLayer');
  SPARKLES.forEach((s, idx) => {
    const el = document.createElement('div');
    el.className = 'sparkle';
    el.id = `sp-${idx}`;
    el.style.width = `${s.size}px`;
    el.style.height = `${s.size}px`;
    sparkleLayer.appendChild(el);
  });
}

/**
 * Renders the full scene deterministically at global film time `globalT` (0..9.5s).
 */
export function renderScene(root, globalT) {
  const topbar = root.querySelector('#topbar');
  const h1Top = root.querySelector('#h1Top');
  const h1Dec = root.querySelector('#h1Dec');
  const subcopy = root.querySelector('#subcopy');
  const heroLayer = root.querySelector('#heroLayer');
  const heroFeather = root.querySelector('#heroFeather');
  const goldenAura = root.querySelector('#goldenAura');
  const goldenArc = root.querySelector('#goldenArc');

  const pulseBtc = root.querySelector('#pulseBtc');
  const pulseSol = root.querySelector('#pulseSol');
  const pulseUsdt = root.querySelector('#pulseUsdt');

  const footerBar = root.querySelector('#footerBar');
  const ctaPhone = root.querySelector('#ctaPhone');
  const ctaSocial = root.querySelector('#ctaSocial');

  // 1. Topbar (0.0 -> 0.55s)
  const pTop = easeOutCubic(norm(globalT, 0.0, 0.55));
  topbar.style.opacity = 0.25 + 0.75 * pTop;
  topbar.style.transform = `translateY(${(1 - pTop) * -22}px)`;

  // 2. Headline "Welcome to" (0.35 -> 0.95s)
  const pH1 = easeOutBack(norm(globalT, 0.35, 0.95));
  h1Top.style.opacity = clamp(norm(globalT, 0.35, 0.7));
  h1Top.style.transform = `translateY(${(1 - pH1) * 44}px) scale(${0.92 + 0.08 * pH1})`;

  // 3. "December." (0.65 -> 1.35s) + subtle shimmer
  const pDec = easeOutBack(norm(globalT, 0.65, 1.35));
  h1Dec.style.opacity = clamp(norm(globalT, 0.65, 1.0));
  h1Dec.style.transform = `translateY(${(1 - pDec) * 52}px) scale(${0.88 + 0.12 * pDec})`;
  const glowWave = 0.5 + 0.5 * Math.sin(globalT * 2.6);
  h1Dec.style.textShadow = `0 8px 28px rgba(5, 150, 73, ${0.15 + 0.18 * glowWave})`;

  // 4. Subcopy (1.1 -> 1.85s)
  const pSub = easeOutCubic(norm(globalT, 1.1, 1.85));
  subcopy.style.opacity = pSub;
  subcopy.style.transform = `translateY(${(1 - pSub) * 26}px)`;

  // 5. Hero Panda layer (1.4 -> 2.4s entrance + gentle continuous float)
  const pHero = easeOutBack(norm(globalT, 1.4, 2.4));
  const floatY = Math.sin(Math.max(0, globalT - 2.4) * 2.1) * 8;
  const floatScale = 1 + Math.sin(Math.max(0, globalT - 2.4) * 1.4) * 0.012;
  heroLayer.style.opacity = clamp(norm(globalT, 1.4, 2.0));
  heroLayer.style.transform = `translateY(${(1 - pHero) * 110 + floatY}px) scale(${(0.9 + 0.1 * pHero) * floatScale})`;
  heroFeather.style.opacity = heroLayer.style.opacity;

  // 6. Golden aura & sweeping arc (2.2 -> 6.5s)
  const pAura = easeOutCubic(norm(globalT, 2.2, 3.0));
  const arcPulse = 0.65 + 0.35 * Math.sin(globalT * 3.2);
  goldenAura.style.opacity = pAura * arcPulse;
  goldenArc.style.opacity = pAura * 0.9;
  goldenArc.style.transform = `rotate(${-6 + Math.sin(globalT * 1.8) * 7}deg) scale(${0.96 + 0.05 * arcPulse})`;

  // 7. Coin pulse rings (active 3.1 -> 9.5s)
  const pCoins = norm(globalT, 3.0, 3.6);
  [
    { el: pulseBtc, phase: 0 },
    { el: pulseSol, phase: 1.1 },
    { el: pulseUsdt, phase: 2.2 },
  ].forEach(({ el, phase }) => {
    const wave = ((globalT * 0.85 + phase) % 1);
    el.style.opacity = pCoins * (1 - wave) * 0.75;
    el.style.transform = `scale(${0.85 + wave * 0.55})`;
  });

  // 8. Footer CTA bar (6.5 -> 7.4s slide up + gentle pill highlight)
  const pFoot = easeOutCubic(norm(globalT, 6.5, 7.3));
  footerBar.style.opacity = clamp(norm(globalT, 6.5, 6.9));
  footerBar.style.transform = `translateY(${(1 - pFoot) * 126}px)`;

  const ctaBeat1 = 1 + 0.04 * Math.sin(Math.max(0, globalT - 7.3) * 4.0) * norm(globalT, 7.3, 7.8);
  const ctaBeat2 = 1 + 0.04 * Math.sin(Math.max(0, globalT - 7.6) * 4.0) * norm(globalT, 7.6, 8.1);
  ctaPhone.style.transform = `scale(${ctaBeat1})`;
  ctaSocial.style.transform = `scale(${ctaBeat2})`;

  // 10. Sparkles drifting gently upward
  const pSpark = clamp(norm(globalT, 0.2, 1.0));
  SPARKLES.forEach((s, idx) => {
    const el = root.querySelector(`#sp-${idx}`);
    const y = ((s.y - globalT * s.speed) % 1200 + 1200) % 1200;
    const twinkle = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(globalT * 3.5 + s.phase));
    el.style.left = `${s.x}px`;
    el.style.top = `${y}px`;
    el.style.opacity = pSpark * twinkle;
  });
}
