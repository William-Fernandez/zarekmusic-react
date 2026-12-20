import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { AudioPlayerContext } from "../../context/contexts.js";

// One hidden SoundCloud player for the whole site, controlled with the
// SoundCloud Widget API so the site's own buttons and progress bars work.
// Only one track plays at a time.

const WIDGET_API_SRC = "https://w.soundcloud.com/player/api.js";

let widgetApiPromise = null;
function loadWidgetApi() {
    if (window.SC?.Widget) return Promise.resolve(window.SC);
    if (!widgetApiPromise) {
        widgetApiPromise = new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = WIDGET_API_SRC;
            script.async = true;
            script.onload = () => resolve(window.SC);
            script.onerror = () => {
                widgetApiPromise = null;
                reject(new Error("SoundCloud player could not be loaded"));
            };
            document.body.appendChild(script);
        });
    }
    return widgetApiPromise;
}

const widgetSrc = (url) =>
    `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}` +
    "&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&visual=false";

export default function AudioPlayerProvider({ children }) {
    const iframeRef = useRef(null);
    const widgetRef = useRef(null);
    const pendingRef = useRef(null); // item waiting for the widget to be ready
    const currentRef = useRef(null);

    const [iframeSrc, setIframeSrc] = useState(null);
    const [currentId, setCurrentId] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [position, setPosition] = useState(0);
    const [duration, setDuration] = useState(0);
    const [error, setError] = useState(null);

    // Starts the given item on an already-loaded widget.
    const startItem = useCallback((widget, item) => {
        if (typeof item.playlistIndex === "number") {
            widget.skip(item.playlistIndex); // skip() also starts playback
        } else {
            widget.play();
        }
    }, []);

    // Create the widget once the iframe exists.
    useEffect(() => {
        if (!iframeSrc || widgetRef.current || !iframeRef.current) return;
        let cancelled = false;

        loadWidgetApi()
            .then((SC) => {
                if (cancelled) return;
                const widget = SC.Widget(iframeRef.current);
                widgetRef.current = widget;
                const E = SC.Widget.Events;

                widget.bind(E.READY, () => {
                    const item = pendingRef.current;
                    pendingRef.current = null;
                    if (item) startItem(widget, item);
                });
                widget.bind(E.PLAY, () => {
                    setIsPlaying(true);
                    setIsLoading(false);
                    widget.getDuration((ms) => setDuration(ms || 0));
                    // A playlist moves on by itself after a set ends; keep
                    // the site in sync by stopping on the next one.
                    const item = currentRef.current;
                    if (item && typeof item.playlistIndex === "number") {
                        widget.getCurrentSoundIndex((index) => {
                            if (index !== item.playlistIndex) widget.pause();
                        });
                    }
                });
                widget.bind(E.PAUSE, () => setIsPlaying(false));
                widget.bind(E.FINISH, () => {
                    setIsPlaying(false);
                    setPosition(0);
                });
                widget.bind(E.PLAY_PROGRESS, (e) => {
                    setPosition(e.currentPosition || 0);
                });
                widget.bind(E.ERROR, () => {
                    setIsLoading(false);
                    setIsPlaying(false);
                    setError("This track could not be played.");
                });
            })
            .catch((err) => {
                if (cancelled) return;
                // Remove the player so the next click tries again from scratch.
                pendingRef.current = null;
                currentRef.current = null;
                setIframeSrc(null);
                setCurrentId(null);
                setIsLoading(false);
                setError(err.message);
            });

        return () => {
            cancelled = true;
        };
    }, [iframeSrc, startItem]);

    const toggle = useCallback(
        (item) => {
            if (!item?.url) return;
            setError(null);
            const widget = widgetRef.current;

            // Same item: play / pause.
            if (currentRef.current?.id === item.id && widget) {
                widget.toggle();
                return;
            }

            const previous = currentRef.current;
            currentRef.current = item;
            setCurrentId(item.id);
            setIsLoading(true);
            setPosition(0);
            setDuration(0);

            if (!widget) {
                // First play: create the hidden player.
                pendingRef.current = item;
                setIframeSrc(widgetSrc(item.url));
                return;
            }

            if (previous && previous.url === item.url) {
                // Same playlist, different set.
                startItem(widget, item);
                return;
            }

            widget.pause();
            widget.load(item.url, {
                auto_play: false,
                hide_related: true,
                show_comments: false,
                show_user: false,
                show_reposts: false,
                visual: false,
                callback: () => {
                    if (currentRef.current?.id === item.id) startItem(widget, item);
                },
            });
        },
        [startItem],
    );

    const seek = useCallback(
        (ratio) => {
            const widget = widgetRef.current;
            if (!widget || !duration) return;
            const ms = Math.max(0, Math.min(1, ratio)) * duration;
            widget.seekTo(ms);
            setPosition(ms);
        },
        [duration],
    );

    const value = useMemo(
        () => ({
            currentId,
            isPlaying,
            isLoading,
            position,
            duration,
            error,
            toggle,
            seek,
        }),
        [currentId, isPlaying, isLoading, position, duration, error, toggle, seek],
    );

    return (
        <AudioPlayerContext.Provider value={value}>
            {children}
            {iframeSrc && (
                <iframe
                    ref={iframeRef}
                    title="SoundCloud player"
                    src={iframeSrc}
                    allow="autoplay; encrypted-media"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="fixed bottom-0 left-0 w-px h-px opacity-0 pointer-events-none"
                />
            )}
        </AudioPlayerContext.Provider>
    );
}

AudioPlayerProvider.propTypes = {
    children: PropTypes.node,
};
