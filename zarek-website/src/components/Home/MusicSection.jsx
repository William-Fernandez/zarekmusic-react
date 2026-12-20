import Reveal from "../ui/Reveal.jsx";
import TrackRow from "../ui/TrackRow.jsx";
import ProgressBar from "../ui/ProgressBar.jsx";
import { ExternalLink, focusRing } from "../ui/SiteLink.jsx";
import { LoadingIcon, PauseIcon, PlayIcon } from "../ui/Icons.jsx";
import useAudioPlayer from "../../hooks/useAudioPlayer.js";
import media from "../../data/media.js";
import { latestRelease, selectedTracks } from "../../data/musicData.js";

function LatestReleasePlayer() {
    const player = useAudioPlayer();
    const isCurrent = player.currentId === latestRelease.id;
    const isPlaying = isCurrent && player.isPlaying;
    const isLoading = isCurrent && player.isLoading;

    return (
        <div className="flex w-full items-center gap-5">
            <button
                type="button"
                onClick={() =>
                    player.toggle({ id: latestRelease.id, url: latestRelease.soundcloudUrl })
                }
                aria-label={`${isPlaying ? "Pause" : "Play"} ${latestRelease.title}`}
                aria-pressed={isPlaying}
                className={`group flex h-14 w-14 flex-none items-center justify-center border-2 border-solid border-ground transition-colors duration-200 hover:bg-ground ${focusRing}`}
            >
                {isLoading ? (
                    <LoadingIcon className="text-[18px] text-amber" />
                ) : isPlaying ? (
                    <PauseIcon className="text-[18px] text-amber group-hover:text-ink" />
                ) : (
                    <PlayIcon className="text-[18px] text-amber" />
                )}
            </button>
            <ProgressBar
                position={isCurrent ? player.position : 0}
                duration={isCurrent ? player.duration : 0}
                onSeek={isCurrent ? player.seek : undefined}
                label={`${latestRelease.title} position`}
            />
        </div>
    );
}

export default function MusicSection() {
    const player = useAudioPlayer();

    return (
        <section
            id="music"
            aria-labelledby="music-heading"
            className="relative z-10 flex w-full scroll-mt-0 flex-col items-start gap-10 bg-ink px-5 py-20 md:gap-16 md:px-12 md:py-32"
        >
            <Reveal className="flex w-full items-end justify-between border-b-2 border-solid border-ground pb-6">
                <h2
                    id="music-heading"
                    className="font-display text-[52px] font-semibold leading-[48px] text-ground md:text-[88px] md:leading-[80px]"
                >
                    MUSIC
                </h2>
            </Reveal>

            <div className="flex w-full flex-col items-stretch gap-8 md:flex-row md:gap-12">
                <Reveal className="relative aspect-square w-full flex-none self-start overflow-hidden bg-ground md:w-[42%] xl:w-[560px]">
                    <img
                        src={media.latestReleaseCover}
                        alt={`${latestRelease.title} cover art`}
                        className="h-full w-full object-cover"
                    />
                </Reveal>

                <Reveal
                    delay={0.1}
                    className="flex grow shrink-0 basis-0 flex-col items-start justify-between gap-8 self-stretch md:gap-12"
                >
                    <div className="flex w-full flex-col items-start gap-6">
                        <span className="font-label text-label text-muted">LATEST RELEASE</span>
                        <h3 className="font-display text-[56px] font-semibold uppercase leading-[52px] text-ground md:text-[72px] md:leading-[68px] xl:text-[112px] xl:leading-[100px]">
                            {latestRelease.title}
                        </h3>
                        <span className="font-label text-label uppercase text-muted">
                            {latestRelease.meta}
                        </span>
                        <p className="max-w-[560px] font-body text-[16px] leading-[26px] text-soft md:text-[18px] md:leading-[28px]">
                            {latestRelease.description}
                        </p>
                    </div>

                    <div className="flex w-full flex-col items-start gap-10">
                        <LatestReleasePlayer />
                        <div className="flex w-full flex-wrap items-center gap-x-5 gap-y-3 border-t border-solid border-line pt-5 md:gap-x-8">
                            <span className="font-label text-label text-muted">LISTEN ON</span>
                            {latestRelease.listenOn.map((store) => (
                                <ExternalLink
                                    key={store.name}
                                    href={store.href}
                                    className="font-body text-[18px] font-medium leading-[24px] text-ground underline underline-offset-4 transition-colors duration-200 hover:text-amber"
                                >
                                    {store.name}
                                </ExternalLink>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </div>

            <div className="flex w-full flex-col items-start gap-4 pt-4 md:pt-8 xl:flex-row xl:gap-12">
                <span className="flex-none font-label text-label text-muted xl:w-[560px] xl:pt-6">
                    SELECTED TRACKS
                </span>
                <Reveal as="ul" className="flex w-full grow flex-col items-start border-t border-solid border-line xl:w-auto xl:basis-0">
                    {selectedTracks.map((track) => (
                        <li key={track.id} className="w-full">
                            <TrackRow
                                id={track.id}
                                title={track.title}
                                meta={track.label}
                                links={[
                                    track.spotifyUrl ? { name: "Spotify", href: track.spotifyUrl } : null,
                                    track.beatportUrl ? { name: "Beatport", href: track.beatportUrl } : null,
                                ].filter(Boolean)}
                                tone="dark"
                            />
                        </li>
                    ))}
                </Reveal>
            </div>

            {player.error && (
                <p role="status" className="font-label text-label text-amber">
                    {player.error}
                </p>
            )}
        </section>
    );
}
