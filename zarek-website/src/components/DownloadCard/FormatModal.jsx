import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import PropTypes from "prop-types";
import { AnimatePresence, motion } from "framer-motion";
import useLenis from "../../hooks/useLenis.js";
import { PlayIcon } from "../ui/Icons.jsx";
import { focusRing } from "../ui/SiteLink.jsx";

const ease = [0.22, 1, 0.36, 1];

// "Choose format" pop-up (Vinyl / Digital). Closes with Esc, the close
// button or a click outside; keeps keyboard focus inside while open and
// pauses page scrolling. Focus returns to the button that opened it.
export default function FormatModal({ open, onClose, release }) {
    const lenis = useLenis();
    const panelRef = useRef(null);
    const closeRef = useRef(null);

    useEffect(() => {
        if (!open) return undefined;
        const previouslyFocused = document.activeElement;
        lenis?.stop();
        document.documentElement.style.overflow = "hidden";
        closeRef.current?.focus();

        const onKey = (e) => {
            if (e.key === "Escape") {
                e.preventDefault();
                onClose();
                return;
            }
            if (e.key !== "Tab" || !panelRef.current) return;
            const items = panelRef.current.querySelectorAll("a[href], button:not([disabled])");
            if (!items.length) return;
            const first = items[0];
            const last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };
        document.addEventListener("keydown", onKey);

        return () => {
            document.removeEventListener("keydown", onKey);
            document.documentElement.style.overflow = "";
            lenis?.start();
            previouslyFocused?.focus?.();
        };
    }, [open, onClose, lenis]);

    return createPortal(
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) onClose();
                    }}
                    data-lenis-prevent
                >
                    <motion.div
                        ref={panelRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="format-modal-title"
                        className="flex w-full max-w-[640px] flex-col items-start gap-6 bg-ink px-6 py-6 md:gap-8 md:px-10 md:py-10"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 16 }}
                        transition={{ duration: 0.35, ease }}
                    >
                        <div className="flex w-full items-start justify-between gap-6">
                            <div className="flex flex-col items-start gap-2">
                                <span className="font-label text-label uppercase text-muted">{release.title}</span>
                                <h2
                                    id="format-modal-title"
                                    className="font-display text-[32px] font-semibold uppercase leading-[36px] text-ground md:text-[48px] md:leading-[52px]"
                                >
                                    Choose format
                                </h2>
                            </div>
                            <button
                                ref={closeRef}
                                type="button"
                                onClick={onClose}
                                aria-label="Close"
                                className={`flex-none text-[24px] text-ground transition-colors duration-200 hover:text-amber ${focusRing}`}
                            >
                                <svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="m5 5 14 14m0-14L5 19" fill="none" stroke="currentColor" strokeWidth="2" />
                                </svg>
                            </button>
                        </div>
                        <ul className="flex w-full flex-col items-start border-t border-solid border-line">
                            {release.formats.map((format) => {
                                // The first option you can click gets the amber arrow.
                                const isMain = format === release.formats.find((f) => f.href);
                                const content = (
                                    <>
                                        <span className="flex flex-col items-start gap-1">
                                            <span className="font-body text-[22px] font-medium leading-[28px] text-ground md:text-[28px] md:leading-[36px]">
                                                {format.name}
                                            </span>
                                            <span className="font-label text-label uppercase text-muted">
                                                {format.href ? format.detail : `${format.detail} · Link coming soon`}
                                            </span>
                                        </span>
                                        {format.href && (
                                            <PlayIcon
                                                filled={isMain}
                                                className={`flex-none text-[18px] ${isMain ? "text-amber" : "text-ground"}`}
                                            />
                                        )}
                                    </>
                                );
                                const rowClass =
                                    "flex w-full items-center justify-between gap-6 border-b border-solid border-line py-6";
                                return (
                                    <li key={format.name} className="w-full">
                                        {format.href ? (
                                            <a
                                                href={format.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${release.title} on ${format.name}, ${format.detail} (opens in a new tab)`}
                                                className={`${rowClass} transition-colors duration-200 hover:bg-ink-hover ${focusRing} focus-visible:outline-offset-0`}
                                            >
                                                {content}
                                            </a>
                                        ) : (
                                            <div className={rowClass}>{content}</div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body,
    );
}

FormatModal.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    release: PropTypes.shape({
        title: PropTypes.string.isRequired,
        formats: PropTypes.arrayOf(
            PropTypes.shape({
                name: PropTypes.string.isRequired,
                detail: PropTypes.string.isRequired,
                href: PropTypes.string,
            }),
        ).isRequired,
    }).isRequired,
};
