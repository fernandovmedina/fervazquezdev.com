"use client";

// Fan carousel behaviour (port of 21st.dev "card-stack"): signed-offset fan
// geometry, click-to-focus, drag/swipe, keyboard nav and auto-advance,
// animated with GSAP. Shared by the Projects and Certifications sections.
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// Fan geometry constants (from the original component defaults)
const MAX_OFFSET = 2; // maxVisible 5
const SPREAD_DEG = 30;
const STEP_DEG = SPREAD_DEG / MAX_OFFSET;
const OVERLAP = 0.48;
const DEPTH_PX = 140;
const TILT_X = 12;
const ACTIVE_LIFT = 22;
const ACTIVE_SCALE = 1.03;
const INACTIVE_SCALE = 0.94;

type Size = { w: number; h: number };

/** Card size for a given stage width. */
export type SizeFn = (stageWidth: number) => Size;

export function useCardStack(len: number, sizeFor: SizeFn, autoAdvanceMs = 3500) {
  const [active, setActive] = useState(0);
  const [size, setSize] = useState<Size | null>(null);
  const [shown, setShown] = useState(0);
  const [infoVisible, setInfoVisible] = useState(true);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<HTMLElement[]>([]);
  const hovering = useRef(false);
  const drag = useRef({ active: false, startX: 0, startT: 0 });
  const animate = useRef(false);
  const sizeForRef = useRef(sizeFor);
  sizeForRef.current = sizeFor;

  const wrap = (n: number) => ((n % len) + len) % len;
  const goTo = (i: number) => setActive(wrap(i));
  const next = () => setActive((a) => wrap(a + 1));
  const prev = () => setActive((a) => wrap(a - 1));

  function signedOffset(i: number) {
    const raw = i - active;
    const alt = raw > 0 ? raw - len : raw + len;
    return Math.abs(alt) < Math.abs(raw) ? alt : raw;
  }

  // Size the cards to the stage width
  useEffect(() => {
    const measure = () => {
      animate.current = false;
      setSize(sizeForRef.current(stageRef.current!.clientWidth));
    };
    measure();

    let resizeT: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeT);
      resizeT = setTimeout(measure, 150);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(resizeT);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Lay out the fan whenever the active card or the size changes
  function layout(withAnimation: boolean) {
    if (!size) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spacing = Math.max(10, Math.round(size.w * (1 - OVERLAP)));

    cardRefs.current.forEach((card, i) => {
      const off = signedOffset(i);
      const abs = Math.abs(off);
      const isActive = off === 0;

      card.style.zIndex = String(100 - abs);
      card.style.cursor = isActive ? "grab" : "pointer";

      gsap.to(card, {
        x: off * spacing,
        y: abs * 10 + (isActive ? -ACTIVE_LIFT : 0),
        z: -abs * DEPTH_PX,
        rotationZ: off * STEP_DEG,
        rotationX: isActive ? 0 : TILT_X,
        scale: isActive ? ACTIVE_SCALE : INACTIVE_SCALE,
        autoAlpha: abs <= MAX_OFFSET ? 1 : 0,
        duration: withAnimation && !reduced ? 0.65 : 0,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  }

  useEffect(() => {
    layout(animate.current);
    animate.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, size]);

  // Fade the details panel out, swap its content, fade back in
  useEffect(() => {
    if (active === shown) return;
    setInfoVisible(false);
    const t = setTimeout(() => {
      setShown(active);
      setInfoVisible(true);
    }, 180);
    return () => clearTimeout(t);
  }, [active, shown]);

  // Auto-advance, paused on hover or drag
  useEffect(() => {
    if (len < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!hovering.current && !drag.current.active) next();
    }, autoAdvanceMs);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [len, autoAdvanceMs]);

  useEffect(() => () => cardRefs.current.forEach((card) => gsap.killTweensOf(card)), []);

  const onPointerDown = (e: React.PointerEvent) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>(".stack-card");
    if (!card || Number(card.dataset.index) !== active) return;
    drag.current = { active: true, startX: e.clientX, startT: performance.now() };
    card.style.cursor = "grabbing";
    card.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current.active) return;
    const dx = e.clientX - drag.current.startX;
    gsap.set(cardRefs.current[active], { x: `+=${dx * 0.15}` });
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!drag.current.active || !size) return;
    drag.current.active = false;
    const dx = e.clientX - drag.current.startX;
    const velocity = (dx / Math.max(1, performance.now() - drag.current.startT)) * 1000;
    const threshold = Math.min(160, size.w * 0.22);

    if (dx > threshold || velocity > 650) prev();
    else if (dx < -threshold || velocity < -650) next();
    else layout(true);
  };

  const onPointerCancel = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    layout(true);
  };

  const stageProps = {
    ref: stageRef,
    tabIndex: 0,
    "aria-roledescription": "carousel",
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    },
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onMouseEnter: () => (hovering.current = true),
    onMouseLeave: () => (hovering.current = false),
  };

  /** Ref callback for the i-th card. */
  const cardRef = (i: number) => (el: HTMLElement | null) => {
    if (el) cardRefs.current[i] = el;
  };

  return { active, shown, infoVisible, size, goTo, stageProps, cardRef };
}
