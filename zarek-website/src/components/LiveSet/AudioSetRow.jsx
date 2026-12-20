import PropTypes from "prop-types";
import useAudioPlayer from "../../hooks/useAudioPlayer.js";
import ProgressBar from "../ui/ProgressBar.jsx";
import { LoadingIcon, PauseIcon, PlayIcon } from "../ui/Icons.jsx";
import { focusRing } from "../ui/SiteLink.jsx";

// One audio set on the Live Sets page. Clicking the row plays it in the
// site's shared player; the row that is playing (or paused) opens to show
// a Play / Pause button and a progress bar you can click to jump.
export default function AudioSetRow({ id, title, url, playlistIndex }) {
    const player = useAudioPlayer();
    const isCurrent = player.currentId === id;
    const isPlaying = isCurrent && player.isPlaying;
    const isLoading = isCurrent && player.isLoading;
    const toggle = () => player.toggle({ id, url, playlistIndex });

    const status = isLoading ? "LOADING" : isPlaying ? "PLAYING" : "PAUSED";

    return (
        <div
            className={`flex w-full flex-col items-start border-b border-solid border-line transition-colors duration-200 ${
                isCurrent ? "gap-6 pb-7" : "hover:bg-ink-hover"
            }`}
        >
            <button
                type="button"
                onClick={toggle}
                aria-pressed={isPlaying}
                aria-label={`${isPlaying ? "Pause" : "Play"} ${title}`}
                className={`flex w-full items-center gap-6 pt-7 text-left ${isCurrent ? "" : "pb-7"} ${focusRing} focus-visible:outline-offset-0`}
            >
                <span className="flex w-[18px] flex-none items-center justify-center text-[18px]">
                    {isLoading ? (
                        <LoadingIcon className="text-amber" />
                    ) : (
                        <PlayIcon filled={isCurrent} className={isCurrent ? "text-amber" : "text-ground"} />
                    )}
                </span>
                <span className="min-w-0 grow shrink basis-0 font-body text-[22px] font-medium leading-[28px] text-ground md:text-[32px] md:leading-[40px]">
                    {title}
                </span>
                {isCurrent && (
                    <span className="hidden flex-none font-label text-label text-amber md:inline">{status}</span>
                )}
            </button>

            {isCurrent && (
                <div className="flex w-full items-center gap-5 md:pl-12">
                    <button
                        type="button"
                        onClick={toggle}
                        aria-label={`${isPlaying ? "Pause" : "Play"} ${title}`}
                        className={`flex h-12 w-12 flex-none items-center justify-center border-2 border-solid border-ground transition-colors duration-200 hover:bg-ground hover:text-ink ${
                            isPlaying ? "text-ground" : "text-amber"
                        } ${focusRing}`}
                    >
                        {isLoading ? (
                            <LoadingIcon className="text-body text-amber" />
                        ) : isPlaying ? (
                            <PauseIcon className="text-body" />
                        ) : (
                            <PlayIcon className="text-body" />
                        )}
                    </button>
                    <ProgressBar
                        position={player.position}
                        duration={player.duration}
                        onSeek={player.seek}
                        label={`${title} position`}
                        rightLabel="SOUNDCLOUD"
                    />
                </div>
            )}
        </div>
    );
}

AudioSetRow.propTypes = {
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    playlistIndex: PropTypes.number,
};
