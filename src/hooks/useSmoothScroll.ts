import Lenis from "lenis";
import { useCallback, useEffect, useRef } from "react";

type UseSmoothScrollOptions = {
  locked?: boolean;
};

export const NAV_HEIGHT = 58;

export function useSmoothScroll({ locked = false }: UseSmoothScrollOptions = {}) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockedRef = useRef(locked);
  const isProgrammaticRef = useRef(false);
  const lastSettledRef = useRef(0);
  const lastDirectionRef = useRef(0);

  useEffect(() => {
    lockedRef.current = locked;
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (locked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [locked]);

  const scrollToWorkStep = useCallback((stepIndex: number) => {
    const workSection = document.getElementById("work");
    if (!workSection) return;

    const workTop = Math.round(workSection.getBoundingClientRect().top + window.scrollY);
    const stepHeight = Math.max(1, window.innerHeight - NAV_HEIGHT);
    const isDesktop = window.innerWidth > 760;
    const target = isDesktop
      ? Math.max(0, workTop - NAV_HEIGHT + stepIndex * stepHeight)
      : Math.max(0, workTop - 72);

    const lenis = lenisRef.current;
    if (!lenis) {
      window.scrollTo({ top: target });
      return;
    }

    isProgrammaticRef.current = true;
    lenis.scrollTo(target, {
      duration: 0.85,
      force: true,
      onComplete: () => {
        isProgrammaticRef.current = false;
        lastSettledRef.current = lenis.scroll;
        lastDirectionRef.current = 0;
      },
    });
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const updateProgress = (progress: number) => {
      document.documentElement.style.setProperty("--scroll-progress", String(progress));
    };

    if (prefersReducedMotion || typeof ResizeObserver === "undefined") {
      updateProgress(0);
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;
    updateProgress(0);

    let lastInputAt = 0;
    let settleTimer: number | undefined;

    const clearSettleTimer = () => {
      if (settleTimer !== undefined) {
        window.clearTimeout(settleTimer);
        settleTimer = undefined;
      }
    };

    const getSnapTargets = (limit: number): number[] => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
      const stepHeight = Math.max(1, window.innerHeight - NAV_HEIGHT);
      const positions: number[] = [];

      for (const section of sections) {
        if (section.id === "contact") continue;
        if (section.id === "top") {
          positions.push(0);
          continue;
        }

        const baseTop = Math.max(
          0,
          Math.round(section.getBoundingClientRect().top + window.scrollY) - NAV_HEIGHT,
        );
        const steps = Number(section.dataset["scrollSteps"] ?? "1");

        if (steps > 1) {
          for (let i = 0; i < steps; i++) {
            positions.push(Math.min(Math.round(limit), baseTop + i * stepHeight));
          }
        } else {
          positions.push(baseTop);
        }
      }

      positions.push(Math.round(limit));
      return Array.from(new Set(positions)).toSorted((a, b) => a - b);
    };

    const settleToNearestSection = () => {
      if (lockedRef.current || isProgrammaticRef.current || window.innerWidth <= 760) return;
      if (Date.now() - lastInputAt < 120 || Math.abs(lenis.velocity) > 0.35) {
        settleTimer = window.setTimeout(settleToNearestSection, 70);
        return;
      }

      const targets = getSnapTargets(lenis.limit);
      if (targets.length === 0) return;

      const current = lenis.scroll;
      const moved = current - lastSettledRef.current;

      let lookup = current;
      if (Math.abs(moved) > 48) {
        const dir = lastDirectionRef.current !== 0 ? lastDirectionRef.current : Math.sign(moved);
        lookup = current + dir * (window.innerHeight * 0.24);
      }

      let nearest = targets[0] ?? 0;
      let minDistance = Math.abs(lookup - nearest);

      for (const target of targets) {
        const distance = Math.abs(lookup - target);
        if (distance < minDistance) {
          minDistance = distance;
          nearest = target;
        }
      }

      if (Math.abs(current - nearest) > 1) {
        isProgrammaticRef.current = true;
        lenis.scrollTo(nearest, {
          duration: 0.52,
          onComplete: () => {
            isProgrammaticRef.current = false;
            lastSettledRef.current = nearest;
            lastDirectionRef.current = 0;
          },
        });
      } else {
        lastSettledRef.current = nearest;
        lastDirectionRef.current = 0;
      }
    };

    const scheduleSettle = () => {
      clearSettleTimer();
      settleTimer = window.setTimeout(settleToNearestSection, 130);
    };

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(lenis.velocity) < 0.05 && !isProgrammaticRef.current) {
        lastSettledRef.current = lenis.scroll;
      }
      lastInputAt = Date.now();
      if (event.deltaY !== 0) {
        lastDirectionRef.current = Math.sign(event.deltaY);
      }
      isProgrammaticRef.current = false;
      scheduleSettle();
    };

    const handleTouch = () => {
      lastInputAt = Date.now();
      isProgrammaticRef.current = false;
      scheduleSettle();
    };

    const unsubscribe = lenis.on("scroll", (instance) => {
      updateProgress(instance.progress);
      if (!isProgrammaticRef.current && !lockedRef.current) {
        scheduleSettle();
      }
    });

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const destination = hash === "#top" ? 0 : document.getElementById(hash.slice(1));
      if (destination === null) return;

      event.preventDefault();
      clearSettleTimer();
      isProgrammaticRef.current = true;
      const isMobile = window.innerWidth <= 760;
      const navOffset = isMobile ? 72 : NAV_HEIGHT;
      const scrollTarget =
        destination === 0
          ? 0
          : Math.max(
              0,
              Math.round(destination.getBoundingClientRect().top + window.scrollY) - navOffset,
            );

      lenis.scrollTo(scrollTarget, {
        duration: 0.95,
        force: true,
        onComplete: () => {
          isProgrammaticRef.current = false;
          lastSettledRef.current = scrollTarget;
          lastDirectionRef.current = 0;
        },
      });
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ") {
        lastInputAt = Date.now();
        lastDirectionRef.current = 1;
        scheduleSettle();
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        lastInputAt = Date.now();
        lastDirectionRef.current = -1;
        scheduleSettle();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouch, { passive: true });
    window.addEventListener("touchmove", handleTouch, { passive: true });
    window.addEventListener("keydown", handleKeyDown, { passive: true });
    document.addEventListener("click", handleAnchorClick);

    return () => {
      clearSettleTimer();
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouch);
      window.removeEventListener("touchmove", handleTouch);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleAnchorClick);
      unsubscribe();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("main > section:not(#top) > .container"),
    );
    if (targets.length === 0) return;

    document.documentElement.classList.add("has-reveal");
    for (const el of targets) {
      el.setAttribute("data-reveal", "");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -10px 0px" },
    );

    for (const el of targets) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-reveal");
    };
  }, []);

  const isProgrammaticScroll = useCallback(() => isProgrammaticRef.current, []);

  return { scrollToWorkStep, isProgrammaticScroll };
}
