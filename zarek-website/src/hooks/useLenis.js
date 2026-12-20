import { useCallback, useContext } from "react";
import { LenisContext } from "../context/contexts.js";

// Returns the shared Lenis instance (set up in components/SmoothScroll).
const useLenis = () => useContext(LenisContext);

export default useLenis;

const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Smoothly scrolls to an element id, e.g. scrollToSection("music").
export function useScrollToSection() {
    const lenis = useLenis();

    return useCallback(
        (id, { immediate = false } = {}) => {
            const target = document.getElementById(id);
            if (!target) return false;

            const instant = immediate || prefersReducedMotion();
            if (lenis) {
                // Lenis measures the page asynchronously; right after it starts
                // (e.g. arriving on /#music) it may not know the page height yet.
                lenis.resize();
                lenis.scrollTo(target, { immediate: instant, force: true });
            } else {
                target.scrollIntoView({
                    behavior: instant ? "auto" : "smooth",
                });
            }
            return true;
        },
        [lenis],
    );
}
