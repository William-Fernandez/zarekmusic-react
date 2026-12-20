import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Lenis from "lenis";
import { useLocation } from "react-router-dom";
import { LenisContext } from "../../context/contexts.js";
import useLenis, { useScrollToSection } from "../../hooks/useLenis.js";

// Handles scroll position on navigation: top of the page on a new route,
// or the matching section when the address has a hash (e.g. /#music).
function ScrollOnNavigate() {
    const { pathname, hash } = useLocation();
    const lenis = useLenis();
    const scrollToSection = useScrollToSection();

    useEffect(() => {
        if (hash) {
            const id = decodeURIComponent(hash.slice(1));
            // Wait a frame so the page content is in the DOM.
            const frame = requestAnimationFrame(() => scrollToSection(id));
            return () => cancelAnimationFrame(frame);
        }
        if (lenis) {
            lenis.scrollTo(0, { immediate: true, force: true });
        } else {
            window.scrollTo(0, 0);
        }
        return undefined;
    }, [pathname, hash, lenis, scrollToSection]);

    return null;
}

export default function SmoothScroll({ children }) {
    const [lenis, setLenis] = useState(null);

    useEffect(() => {
        if ("scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }

        const instance = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
        });

        let frame;
        const raf = (time) => {
            instance.raf(time);
            frame = requestAnimationFrame(raf);
        };
        frame = requestAnimationFrame(raf);
        setLenis(instance);

        return () => {
            cancelAnimationFrame(frame);
            instance.destroy();
            setLenis(null);
        };
    }, []);

    return (
        <LenisContext.Provider value={lenis}>
            <ScrollOnNavigate />
            {children}
        </LenisContext.Provider>
    );
}

SmoothScroll.propTypes = {
    children: PropTypes.node,
};
