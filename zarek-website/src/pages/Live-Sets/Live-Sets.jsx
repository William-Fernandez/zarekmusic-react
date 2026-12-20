import Meta from "../../components/MetaTag/Meta.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import SiteHeader from "../../components/ui/SiteHeader.jsx";
import PageHeading from "../../components/ui/PageHeading.jsx";
import Reveal from "../../components/ui/Reveal.jsx";
import VideoFeature from "../../components/ui/VideoFeature.jsx";
import { ExternalLink } from "../../components/ui/SiteLink.jsx";
import AudioSetRow from "../../components/LiveSet/AudioSetRow.jsx";
import useAudioPlayer from "../../hooks/useAudioPlayer.js";
import media from "../../data/media.js";
import {
    audioSets,
    liveSetsPlaylistUrl,
    soundcloudProfileUrl,
    totalSets,
    videoSets,
} from "../../data/liveSetsData.js";

const description =
    "Watch and listen to live sets by Zarek (COL): filmed club sessions and recorded DJ mixes of groove-driven house and tech house.";

const [featured, earlier] = videoSets;

const textLink =
    "-my-1 inline-block py-1 font-body text-[16px] font-medium leading-[24px] underline underline-offset-4 transition-colors duration-200 hover:text-amber";

function Videos() {
    return (
        <section
            aria-label="Videos"
            className="flex w-full flex-col items-start gap-6 px-5 pb-16 md:px-12 md:pb-24"
        >
            <Reveal className="w-full">
                <VideoFeature
                    title={featured.title}
                    youtubeId={featured.playsOnSite ? featured.youtubeId : undefined}
                    image={media.liveSetsFeaturedVideoImage}
                    fallbackUrl={featured.youtubeUrl}
                    className="aspect-video w-full"
                    cutClassName="w-[80px] h-[139px] md:w-[200px] md:h-[346px] lg:w-[260px] lg:h-[450px]"
                    buttonClassName="h-16 w-16 md:h-28 md:w-28"
                    iconClassName="text-[24px] md:text-[40px]"
                />
            </Reveal>
            <div className="flex w-full flex-col items-start gap-3 md:flex-row md:justify-between md:gap-12">
                <h2 className="max-w-[900px] font-display text-[28px] font-semibold uppercase leading-[32px] text-ink md:text-[40px] md:leading-[44px] lg:text-[48px] lg:leading-[52px]">
                    {featured.title}
                </h2>
                <div className="flex flex-none flex-col items-start gap-2 md:items-end md:pt-2">
                    <span className="font-label text-label text-ink">LATEST · YOUTUBE</span>
                    <ExternalLink href={featured.youtubeUrl} className={`${textLink} text-ink`}>
                        Watch on YouTube
                    </ExternalLink>
                </div>
            </div>

            <Reveal className="mt-6 flex w-full flex-col items-start gap-5 border-t border-solid border-ink pt-8 md:mt-12 md:flex-row md:items-end md:gap-12 md:pt-12">
                <VideoFeature
                    title={earlier.title}
                    youtubeId={earlier.playsOnSite ? earlier.youtubeId : undefined}
                    image={media.liveSetsEarlierVideoImage}
                    fallbackUrl={earlier.youtubeUrl}
                    className="aspect-video w-full flex-none md:w-[48%] xl:w-[560px]"
                    cutClassName="hidden"
                    buttonClassName="h-16 w-16"
                    iconClassName="text-[24px]"
                />
                <div className="flex min-w-0 grow shrink-0 basis-0 flex-col items-start gap-4">
                    <span className="font-label text-label text-ink">EARLIER · YOUTUBE</span>
                    <h2 className="font-display text-[28px] font-semibold uppercase leading-[32px] text-ink md:text-[32px] md:leading-[36px] lg:text-[40px] lg:leading-[44px]">
                        {earlier.title}
                    </h2>
                    <ExternalLink href={earlier.youtubeUrl} className={`${textLink} text-ink`}>
                        Watch on YouTube
                    </ExternalLink>
                </div>
            </Reveal>
        </section>
    );
}

function AudioSets() {
    const player = useAudioPlayer();
    return (
        <section
            aria-labelledby="audio-sets-heading"
            className="flex w-full flex-col items-start gap-8 bg-ink px-5 py-16 md:gap-12 md:px-12 md:py-24"
        >
            <div className="flex w-full flex-col items-start gap-3 border-b-2 border-solid border-ground pb-6 md:flex-row md:items-end md:justify-between">
                <h2
                    id="audio-sets-heading"
                    className="font-display text-[40px] font-semibold uppercase leading-[40px] text-ground md:text-[56px] md:leading-[56px]"
                >
                    Audio sets
                </h2>
                <ExternalLink href={soundcloudProfileUrl} className={`${textLink} text-ground`}>
                    Follow on SoundCloud
                </ExternalLink>
            </div>
            <ul className="flex w-full flex-col items-start">
                {audioSets.map((set) => (
                    <li key={set.id} className="w-full">
                        <AudioSetRow
                            id={set.id}
                            title={set.title}
                            url={liveSetsPlaylistUrl}
                            playlistIndex={set.playlistIndex}
                        />
                    </li>
                ))}
            </ul>
            {player.error && (
                <p role="status" className="font-label text-label text-amber">
                    {player.error}
                </p>
            )}
        </section>
    );
}

export default function LiveSets() {
    const currentUrl = window.location.href;
    return (
        <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-ground font-body text-ink antialiased">
            <Meta
                title="Live Sets | Zarek (COL)"
                description={description}
                keywords="zarek,zarek
                dj,zarek (col),lady shake,zarek beatport,zarek music,zarek live"
                author="William Fernandez"
                ogUrl={currentUrl}
                ogTitle="Live Sets | Zarek (COL)"
                ogDescription={description}
                ogImage="/og-image.jpg"
            />
            <SiteHeader />
            <main className="flex w-full flex-col">
                <PageHeading
                    title="Live Sets"
                    label={`${totalSets} sets · ${videoSets.length} video · ${audioSets.length} audio`}
                />
                <Videos />
                <AudioSets />
            </main>
            <Footer />
        </div>
    );
}
