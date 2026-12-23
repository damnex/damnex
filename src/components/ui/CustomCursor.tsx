import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "interactive" | "text";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const pointerRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const rippleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let haloX = -100;
    let haloY = -100;
    let isVisible = false;
    let isPressed = false;
    let mode: CursorMode = "default";
    let rafId = 0;

    const applyState = () => {
      const pointer = pointerRef.current;
      const halo = haloRef.current;
      if (!pointer || !halo) return;

      const visible = isVisible && mode !== "text";
      pointer.style.opacity = visible ? "1" : "0";
      halo.style.opacity = visible ? "1" : "0";

      pointer.dataset["mode"] = mode;
      pointer.dataset["pressed"] = isPressed ? "true" : "false";
      halo.dataset["mode"] = mode;
      halo.dataset["pressed"] = isPressed ? "true" : "false";
    };

    const detectMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return "default";
      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        return "text";
      }
      if (
        target.closest(
          "a, button, [role='button'], [role='tab'], .product-card, .rnd-list__item, .creative-work",
        )
      ) {
        return "interactive";
      }
      return "default";
    };

    const tick = () => {
      haloX += (targetX - haloX) * 0.18;
      haloY += (targetY - haloY) * 0.18;

      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${haloX}px, ${haloY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;

      if (!isVisible) {
        haloX = targetX;
        haloY = targetY;
        isVisible = true;
      }

      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      const nextMode = detectMode(event.target);
      if (nextMode !== mode) {
        mode = nextMode;
      }
      applyState();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      isPressed = true;
      applyState();

      const ripple = rippleRef.current;
      if (ripple && mode !== "text") {
        ripple.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
        ripple.classList.remove("is-rippling");
        ripple.getBoundingClientRect();
        ripple.classList.add("is-rippling");
      }
    };

    const handlePointerUp = () => {
      if (!isPressed) return;
      isPressed = false;
      applyState();
    };

    const handleLeave = () => {
      isVisible = false;
      isPressed = false;
      applyState();
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("blur", handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="damnex-cursor-layer" aria-hidden="true">
      <div className="damnex-cursor-halo" ref={haloRef} data-mode="default" data-pressed="false" />
      <div className="damnex-cursor-ripple" ref={rippleRef} />
      <div
        className="damnex-cursor-pointer"
        ref={pointerRef}
        data-mode="default"
        data-pressed="false"
      >
        <svg viewBox="0 0 28 28" width="26" height="26" fill="none">
          <defs>
            <linearGradient
              id="damnex-cursor-grad"
              x1="4"
              y1="4"
              x2="23"
              y2="22"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="55%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <path
            d="M4.3 4.2C3.9 3.4 4.8 2.6 5.6 3.1L22.5 12.6C23.5 13.1 23.3 14.6 22.2 14.9L15.1 16.5C14.5 16.6 14 17 13.7 17.6L9.9 23.6C9.3 24.5 7.9 24.3 7.7 23.2L4.3 4.2Z"
            fill="url(#damnex-cursor-grad)"
            stroke="#ffffff"
            strokeWidth="2.6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
