import Reveal from "../ui/Reveal.jsx";
import SiteLink, { ExternalLink } from "../ui/SiteLink.jsx";
import TrackRow from "../ui/TrackRow.jsx";
import VideoFeature from "../ui/VideoFeature.jsx";
import media from "../../data/media.js";
import {
    audioSets,
    liveSetsPlaylistUrl,
    totalSets,
    videoSets,
} from "../../data/liveSetsData.js";

const featured = videoSets[0];
const moreSets = audioSets.slice(0, 3);

export default function LiveSetsTeaser() {
    return (
        <section
            aria-labelledby="live-sets-heading"
            className="relative z-10 flex w-full flex-col items-start gap-6 bg-ground pt-16 md:gap-10 md:pt-24"
        >
            <div className="flex w-full flex-col items-start px-5 md:px-12">
                <Reveal className="flex w-full flex-col items-start gap-4 border-b-2 border-solid border-ink pb-6 md:flex-row md:items-end md:justify-between md:gap-0">
                    <h2
                        id="live-sets-heading"
                        className="font-display text-[52px] font-semibold leading-[48px] text-ink md:text-[88px] md:leading-[80px]"
                    >
                        LIVE SETS
                    </h2>
                    <SiteLink
                        to="/live-sets"
                        className="font-body text-[16px] font-medium leading-[24px] text-ink underline underline-offset-4 transition-colors duration-200 hover:text-amber"
                    >
                        All {totalSets} live sets
                    </SiteLink>
                </Reveal>
            </div>

            <Reveal className="w-full">
                <VideoFeature
                    title={featured.title}
                    youtubeId={featured.playsOnSite ? featured.youtubeId : undefined}
                    image={media.liveSetFeatureImage}
                    imagePosition="50% 50%"
                    fallbackUrl={featured.youtubeUrl}
                    className="aspect-[4/5] w-full md:aspect-[21/9]"
                    caption={
                        <div className="absolute bottom-0 left-0 flex w-full items-center justify-between gap-6 bg-ink/80 px-5 pb-5 pt-4 md:px-12 md:pb-6 md:pt-5">
                            <span className="max-w-[240px] font-label text-label uppercase text-white md:max-w-none">
                                {featured.title}
                            </span>
                            <ExternalLink
                                href={featured.youtubeUrl}
                                className="relative -my-2 flex-none py-2 font-label text-label text-white underline underline-offset-4 transition-colors duration-200 hover:text-amber"
                            >
                                YOUTUBE ↗
                            </ExternalLink>
                        </div>
                    }
                />
            </Reveal>

            <div className="flex w-full flex-col items-start gap-4 px-5 pt-2 md:px-12 md:pt-6 xl:flex-row xl:gap-12">
                <span className="flex-none font-label text-label text-ink xl:w-[560px] xl:pt-6">
                    MORE SETS
                </span>
                <Reveal as="ul" className="flex w-full grow flex-col items-start border-t border-solid border-ink xl:w-auto xl:basis-0">
                    {moreSets.map((set) => (
                        <li key={set.id} className="w-full">
                            <TrackRow
                                id={set.id}
                                title={set.title}
                                meta="SOUNDCLOUD"
                                url={liveSetsPlaylistUrl}
                                playlistIndex={set.playlistIndex}
                                tone="light"
                            />
                        </li>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}
