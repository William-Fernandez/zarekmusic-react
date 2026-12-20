import PropTypes from "prop-types";

// Triangle "play" mark used across the redesign (filled or outlined).
export function PlayIcon({ filled = true, className = "" }) {
    return (
        <svg
            className={className}
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
        >
            <path
                d="m5 2 17 10L5 22Z"
                fill={filled ? "currentColor" : "none"}
                stroke={filled ? "none" : "currentColor"}
                strokeWidth={filled ? 0 : 2}
                strokeLinejoin="miter"
            />
        </svg>
    );
}

PlayIcon.propTypes = {
    filled: PropTypes.bool,
    className: PropTypes.string,
};

export function PauseIcon({ className = "" }) {
    return (
        <svg
            className={className}
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
        >
            <path d="M6 4h4v16H6zm8 0h4v16h-4z" fill="currentColor" />
        </svg>
    );
}

PauseIcon.propTypes = {
    className: PropTypes.string,
};

// Small spinner shown while a track is loading.
export function LoadingIcon({ className = "" }) {
    return (
        <svg
            className={`animate-spin ${className}`}
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
        >
            <path
                d="M12 3a9 9 0 1 0 9 9"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
            />
        </svg>
    );
}

LoadingIcon.propTypes = {
    className: PropTypes.string,
};

// Light diagonal panel (the triangle cut) used over photos.
export function DiagonalCut({ className = "", path = "M0 0h300L0 520Z", viewBox = "0 0 300 520" }) {
    return (
        <svg
            className={className}
            viewBox={viewBox}
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
        >
            <path d={path} fill="currentColor" />
        </svg>
    );
}

DiagonalCut.propTypes = {
    className: PropTypes.string,
    path: PropTypes.string,
    viewBox: PropTypes.string,
};
