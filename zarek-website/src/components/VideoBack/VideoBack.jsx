import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import videoMp4 from "../../assets/video/Party-Video-web.mp4";
import videoPoster from "../../assets/img/zarek-live.jpg";

// Muted, looping background video.
// Used by the home hero, which passes its own position and overlay.
function BackgroundVideo({
    className = "fixed top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none",
    videoClassName = "absolute inset-0 w-full h-full object-cover",
    overlayClassName = "absolute inset-0 bg-black/85",
    mp4 = videoMp4,
    poster = videoPoster,
    tintOpacity = 0,
}) {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return undefined;

        // Respect "reduce motion": keep the still frame instead of playing.
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

        // Start (or restart) playback. Retried whenever the video has data,
        // the tab becomes visible again, or the motion setting changes, so a
        // single failed attempt never leaves the still frame showing.
        const tryPlay = () => {
            if (reduceMotion.matches) {
                video.pause();
                return;
            }
            if (!video.paused) return;
            video.muted = true;
            video.play().catch(() => undefined);
        };
        const onVisible = () => {
            if (document.visibilityState === "visible") tryPlay();
        };

        tryPlay();
        video.addEventListener("loadeddata", tryPlay);
        video.addEventListener("canplay", tryPlay);
        document.addEventListener("visibilitychange", onVisible);
        reduceMotion.addEventListener("change", tryPlay);
        return () => {
            video.removeEventListener("loadeddata", tryPlay);
            video.removeEventListener("canplay", tryPlay);
            document.removeEventListener("visibilitychange", onVisible);
            reduceMotion.removeEventListener("change", tryPlay);
        };
    }, []);

    return (
        <div className={className} aria-hidden="true">
            <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster={poster}
                className={videoClassName}
            >
                <source src={mp4} type="video/mp4" />
            </video>
            {tintOpacity > 0 && (
                <div className="absolute inset-0 bg-black" style={{ opacity: tintOpacity }}></div>
            )}
            {overlayClassName && <div className={overlayClassName}></div>}
        </div>
    );
}

BackgroundVideo.propTypes = {
    className: PropTypes.string,
    videoClassName: PropTypes.string,
    overlayClassName: PropTypes.string,
    mp4: PropTypes.string,
    poster: PropTypes.string,
    tintOpacity: PropTypes.number, // 0–1, flat black layer over the video
};

export default BackgroundVideo;
