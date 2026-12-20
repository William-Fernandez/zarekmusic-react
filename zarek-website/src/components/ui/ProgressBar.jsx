import PropTypes from "prop-types";
import formatTime from "../../assets/Utils/formatTime.js";

// Thin progress line with elapsed / total time underneath.
// When `onSeek` is given the line can be clicked or moved with arrow keys.
export default function ProgressBar({
    position = 0,
    duration = 0,
    onSeek,
    label = "Track position",
    trackClassName = "bg-line",
    timeClassName = "text-muted",
    rightLabel,
}) {
    const ratio = duration > 0 ? Math.min(1, position / duration) : 0;
    const canSeek = Boolean(onSeek) && duration > 0;

    const handleClick = (e) => {
        if (!canSeek) return;
        const rect = e.currentTarget.getBoundingClientRect();
        onSeek((e.clientX - rect.left) / rect.width);
    };

    const handleKeyDown = (e) => {
        if (!canSeek) return;
        const step = 5000 / duration; // 5 seconds
        if (e.key === "ArrowRight") {
            e.preventDefault();
            onSeek(ratio + step);
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            onSeek(ratio - step);
        }
    };

    return (
        <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2">
            <div
                className={`group relative flex w-full items-center py-2 -my-2 ${canSeek ? "cursor-pointer" : ""}`}
                onClick={handleClick}
                onKeyDown={handleKeyDown}
                role={canSeek ? "slider" : undefined}
                tabIndex={canSeek ? 0 : undefined}
                aria-label={canSeek ? label : undefined}
                aria-valuemin={canSeek ? 0 : undefined}
                aria-valuemax={canSeek ? Math.round(duration / 1000) : undefined}
                aria-valuenow={canSeek ? Math.round(position / 1000) : undefined}
                aria-valuetext={canSeek ? `${formatTime(position)} of ${formatTime(duration)}` : undefined}
            >
                <div className={`h-0.5 w-full ${trackClassName}`}>
                    <div
                        className="h-0.5 bg-amber transition-[width] duration-200 ease-linear"
                        style={{ width: `${ratio * 100}%` }}
                    />
                </div>
            </div>
            <div className="flex w-full items-center justify-between">
                <span className={`font-label text-label ${timeClassName}`}>
                    {formatTime(position)}
                </span>
                <span className={`font-label text-label ${timeClassName}`}>
                    {rightLabel ?? formatTime(duration)}
                </span>
            </div>
        </div>
    );
}

ProgressBar.propTypes = {
    position: PropTypes.number,
    duration: PropTypes.number,
    onSeek: PropTypes.func,
    label: PropTypes.string,
    trackClassName: PropTypes.string,
    timeClassName: PropTypes.string,
    rightLabel: PropTypes.node,
};
