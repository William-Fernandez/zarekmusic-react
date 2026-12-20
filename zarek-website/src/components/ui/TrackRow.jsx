import PropTypes from "prop-types";
import useAudioPlayer from "../../hooks/useAudioPlayer.js";
import { LoadingIcon, PlayIcon } from "./Icons.jsx";
import { focusRing } from "./SiteLink.jsx";

const tones = {
    dark: {
        row: "border-line",
        hover: "hover:bg-ink-hover",
        title: "text-ground",
        meta: "text-muted",
        activeMeta: "text-amber",
        icon: "text-ground",
        link: "text-ground hover:text-amber",
    },
    light: {
        row: "border-ink",
        hover: "hover:bg-ink/5",
        title: "text-ink",
        meta: "text-ink",
        activeMeta: "text-ink", // amber text is too faint on the light background
        icon: "text-ink",
        link: "text-ink hover:text-amber",
    },
};

function ArrowIcon({ className = "" }) {
    return (
        <svg className={className} width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
    );
}

ArrowIcon.propTypes = { className: PropTypes.string };

// One row of a track / set list. Three clearly different kinds:
// - Playable (`url`): the row is a Play / Pause button for the shared player.
//   Any `links` (e.g. Beatport) are shown as separate "NAME ↗" links.
// - External (`links`, no `url`): an arrow icon instead of Play; the title
//   opens the first link and every link is listed on the right.
// - Neither: plain text, no icon and no action.
export default function TrackRow({ id, title, meta, url, playlistIndex, links = [], tone = "dark" }) {
    const player = useAudioPlayer();
    const t = tones[tone];
    const isCurrent = Boolean(url) && player.currentId === id;
    const isPlaying = isCurrent && player.isPlaying;
    const isLoading = isCurrent && player.isLoading;

    const rowClass = `flex w-full items-center gap-4 border-b border-solid transition-colors duration-200 md:gap-6 ${t.row}`;
    const innerClass = "flex min-w-0 grow items-center gap-5 py-5 text-left";
    const textWrap = "flex min-w-0 grow flex-col items-start gap-1 md:flex-row md:items-center md:gap-5";
    const titleClass = `min-w-0 grow font-body text-[20px] font-medium leading-[28px] md:text-[24px] md:leading-[32px] ${t.title}`;
    const metaBase = "flex-none font-label text-label uppercase";
    const iconBox = "flex w-[14px] flex-none items-center justify-center text-[14px]";
    const linkClass = `-my-1 inline-flex items-center gap-1.5 py-1 font-label text-label underline underline-offset-4 transition-colors duration-200 ${t.link} ${focusRing}`;

    // primaryHref: that link is already reachable from the title, so its
    // copy on the right is hidden from screen readers and the Tab key.
    const linkList = (primaryHref) =>
        links.length > 0 && (
            <span className="flex flex-none flex-col items-end gap-2 py-5 md:flex-row md:items-center md:gap-6">
                {links.map((link) => {
                    const duplicate = link.href === primaryHref;
                    return (
                        <a
                            key={link.name}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={duplicate ? undefined : `${title} on ${link.name} (opens in a new tab)`}
                            aria-hidden={duplicate || undefined}
                            tabIndex={duplicate ? -1 : undefined}
                            className={linkClass}
                        >
                            {link.name.toUpperCase()}
                            <ArrowIcon className="text-[11px]" />
                        </a>
                    );
                })}
            </span>
        );

    if (url) {
        const status = isLoading ? "LOADING" : isPlaying ? "PLAYING" : isCurrent ? "PAUSED" : meta;
        return (
            <div className={`${rowClass} ${t.hover}`}>
                <button
                    type="button"
                    onClick={() => player.toggle({ id, url, playlistIndex })}
                    aria-pressed={isPlaying}
                    aria-label={`${isPlaying ? "Pause" : "Play"} ${title}`}
                    className={`${innerClass} ${focusRing} focus-visible:outline-offset-0`}
                >
                    <span className={iconBox}>
                        {isLoading ? (
                            <LoadingIcon className="text-amber" />
                        ) : (
                            <PlayIcon filled={isCurrent} className={isCurrent ? "text-amber" : t.icon} />
                        )}
                    </span>
                    <span className={textWrap}>
                        <span className={titleClass}>{title}</span>
                        {status && (
                            <span className={`${metaBase} ${isCurrent ? t.activeMeta : t.meta}`}>{status}</span>
                        )}
                    </span>
                </button>
                {linkList(null)}
            </div>
        );
    }

    if (links.length > 0) {
        const primary = links[0];
        return (
            <div className={`${rowClass} ${t.hover}`}>
                <a
                    href={primary.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${title} on ${primary.name} (opens in a new tab)`}
                    className={`${innerClass} ${focusRing} focus-visible:outline-offset-0`}
                >
                    <span className={`${iconBox} ${t.icon}`}>
                        <ArrowIcon />
                    </span>
                    <span className={textWrap}>
                        <span className={titleClass}>{title}</span>
                        {meta && <span className={`${metaBase} ${t.meta}`}>{meta}</span>}
                    </span>
                </a>
                {linkList(primary.href)}
            </div>
        );
    }

    return (
        <div className={rowClass}>
            <span className={innerClass}>
                <span className={iconBox} aria-hidden="true" />
                <span className={textWrap}>
                    <span className={titleClass}>{title}</span>
                    {meta && <span className={`${metaBase} ${t.meta}`}>{meta}</span>}
                </span>
            </span>
        </div>
    );
}

const linkShape = PropTypes.shape({
    name: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
});

TrackRow.propTypes = {
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    meta: PropTypes.string,
    url: PropTypes.string,
    playlistIndex: PropTypes.number,
    links: PropTypes.arrayOf(linkShape),
    tone: PropTypes.oneOf(["dark", "light"]),
};
