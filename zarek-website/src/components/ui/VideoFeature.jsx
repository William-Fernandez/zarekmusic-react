import { useState } from "react";
import PropTypes from "prop-types";
import { DiagonalCut, PlayIcon } from "./Icons.jsx";
import { focusRing } from "./SiteLink.jsx";

// Video block: shows a still image with a play button. With a YouTube id the
// video loads in place on click (nothing loads from YouTube before that);
// without one, the button opens `fallbackUrl` in a new tab.
export default function VideoFeature({
    title,
    youtubeId,
    image,
    imageMobile, // optional tall crop used below 768px
    fallbackUrl,
    className = "",
    imagePosition = "50% 40%",
    caption,
    cutClassName = "w-[120px] h-[208px] md:w-[300px] md:h-[520px]",
    buttonClassName = "h-20 w-20 md:h-28 md:w-28",
    iconClassName = "text-[28px] md:text-[40px]",
}) {
    const [playing, setPlaying] = useState(false);

    if (playing && youtubeId) {
        return (
            <div className={`relative overflow-hidden bg-ink ${className}`}>
                <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                />
            </div>
        );
    }

    const buttonClasses = `group relative flex flex-none items-center justify-center border-2 border-solid border-white transition-colors duration-200 hover:bg-ink ${buttonClassName} ${focusRing}`;
    const icon = <PlayIcon className={`text-amber ${iconClassName}`} />;

    return (
        <div className={`relative flex flex-col items-center justify-center overflow-hidden ${className}`}>
            <picture>
                {imageMobile && <source media="(max-width: 767px)" srcSet={imageMobile} />}
                <img
                    src={image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: imagePosition }}
                />
            </picture>
            <DiagonalCut className={`absolute -left-px -top-px text-ground ${cutClassName}`} />
            {youtubeId ? (
                <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    aria-label={`Play video: ${title}`}
                    className={buttonClasses}
                >
                    {icon}
                </button>
            ) : fallbackUrl ? (
                <a
                    href={fallbackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch on YouTube: ${title} (opens in a new tab)`}
                    className={buttonClasses}
                >
                    {icon}
                </a>
            ) : null}
            {caption}
        </div>
    );
}

VideoFeature.propTypes = {
    title: PropTypes.string.isRequired,
    youtubeId: PropTypes.string,
    image: PropTypes.string.isRequired,
    imageMobile: PropTypes.string,
    fallbackUrl: PropTypes.string,
    className: PropTypes.string,
    imagePosition: PropTypes.string,
    caption: PropTypes.node,
    cutClassName: PropTypes.string,
    buttonClassName: PropTypes.string,
    iconClassName: PropTypes.string,
};
