import { useCallback, useState } from "react";
import PropTypes from "prop-types";
import Meta from "../../components/MetaTag/Meta.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import SiteHeader from "../../components/ui/SiteHeader.jsx";
import PageHeading from "../../components/ui/PageHeading.jsx";
import Reveal from "../../components/ui/Reveal.jsx";
import { ExternalLink, focusRing } from "../../components/ui/SiteLink.jsx";
import FormatModal from "../../components/DownloadCard/FormatModal.jsx";
import bandcampData from "../../data/bandcampData.js";
import {
    bandcampUrl,
    beatportArtistUrl,
    featuredReleases,
    moreReleases,
} from "../../data/downloadData.js";

const description =
    "Buy and download music by Zarek (COL) on Beatport, Bandcamp and vinyl, from his latest singles to earlier EPs and collaborations.";

const textLink =
    "-my-1 inline-block py-1 font-body text-[16px] font-medium leading-[24px] underline underline-offset-4 transition-colors duration-200 hover:text-amber";
const solidButton = `flex flex-none items-center justify-center bg-ink px-8 py-4 font-body text-[15px] font-medium leading-[20px] text-ground transition-colors duration-200 hover:bg-amber hover:text-ink ${focusRing}`;

function FeaturedRelease({ release, onChooseFormat }) {
    return (
        <Reveal className="flex w-full min-w-0 grow shrink-0 basis-0 flex-col items-start gap-6 border-b border-solid border-ink pb-6 md:flex-row md:items-end">
            <img
                src={release.cover}
                alt={`${release.title} cover art`}
                className="aspect-square w-full flex-none bg-ink object-cover md:w-[280px]"
            />
            <div className="flex min-w-0 grow shrink basis-0 flex-col items-start gap-5 self-stretch md:self-auto">
                <div className="flex flex-col items-start gap-2">
                    <span
                        className={`font-label text-label uppercase ${
                            release.highlightTag ? "bg-ink px-2 py-1 text-amber" : "text-ink"
                        }`}
                    >
                        {release.tag}
                    </span>
                    <h2 className="font-display text-[32px] font-semibold uppercase leading-[36px] text-ink md:text-[40px] md:leading-[44px]">
                        {release.title}
                    </h2>
                    <span className="font-label text-label uppercase text-ink">{release.meta}</span>
                </div>
                {release.formats ? (
                    <button
                        type="button"
                        onClick={onChooseFormat}
                        aria-haspopup="dialog"
                        className={solidButton}
                    >
                        Buy
                    </button>
                ) : (
                    <ExternalLink href={release.buy.href} className={solidButton}>
                        {release.buy.label}
                    </ExternalLink>
                )}
            </div>
        </Reveal>
    );
}

FeaturedRelease.propTypes = {
    release: PropTypes.object.isRequired,
    onChooseFormat: PropTypes.func,
};

function MoreReleases() {
    return (
        <section
            aria-labelledby="more-releases-heading"
            className="flex w-full flex-col items-start gap-4 px-5 pb-16 md:flex-row md:gap-12 md:px-12 md:pb-24"
        >
            <div className="flex flex-none flex-col items-start gap-2 md:w-[200px] md:pt-4 lg:w-[290px]">
                <h2 id="more-releases-heading" className="font-label text-label uppercase text-ink">
                    More releases
                </h2>
                <span className="font-body text-body text-ink">Digital, on Beatport</span>
            </div>
            <Reveal className="flex w-full min-w-0 grow shrink-0 basis-0 flex-col items-start border-t border-solid border-ink">
                <ul className="flex w-full flex-col items-start">
                    {moreReleases.map((release) => (
                        <li
                            key={release.id}
                            className="flex w-full items-center gap-5 border-b border-solid border-ink py-3"
                        >
                            <img
                                src={release.cover}
                                alt=""
                                loading="lazy"
                                className="h-12 w-12 flex-none bg-ink object-cover"
                            />
                            <div className="flex min-w-0 grow shrink basis-0 flex-col items-start">
                                <span className="font-body text-[18px] font-medium leading-[24px] text-ink md:text-[22px] md:leading-[28px]">
                                    {release.title}
                                </span>
                                <span className="font-label text-label uppercase text-ink">{release.meta}</span>
                            </div>
                            <ExternalLink
                                href={release.href}
                                aria-label={`Buy ${release.title} on Beatport (opens in a new tab)`}
                                className="-mx-2 -my-2 flex-none px-2 py-2 font-body text-[15px] font-medium leading-[20px] text-ink underline underline-offset-4 transition-colors duration-200 hover:text-amber"
                            >
                                Buy
                            </ExternalLink>
                        </li>
                    ))}
                </ul>
                <div className="pt-6">
                    <ExternalLink href={beatportArtistUrl} className={`${textLink} text-ink`}>
                        All releases on Beatport
                    </ExternalLink>
                </div>
            </Reveal>
        </section>
    );
}

function Bandcamp() {
    return (
        <section
            aria-labelledby="bandcamp-heading"
            className="flex w-full flex-col items-start gap-8 bg-ink px-5 py-16 md:gap-12 md:px-12 md:py-24"
        >
            <div className="flex w-full flex-col items-start gap-3 border-b-2 border-solid border-ground pb-6 md:flex-row md:items-end md:justify-between">
                <h2
                    id="bandcamp-heading"
                    className="font-display text-[40px] font-semibold uppercase leading-[40px] text-ground md:text-[56px] md:leading-[56px]"
                >
                    Bandcamp
                </h2>
                <ExternalLink href={bandcampUrl} className={`${textLink} text-ground`}>
                    Visit Bandcamp
                </ExternalLink>
            </div>
            <ul className="flex w-full flex-col items-start gap-10 md:flex-row md:flex-wrap md:gap-12">
                {bandcampData.map((release) => (
                    <Reveal
                        as="li"
                        key={release.id}
                        className="flex w-full flex-none flex-col items-stretch gap-6 md:w-80"
                    >
                        <img
                            src={release.image}
                            alt={`${release.title} cover art`}
                            loading="lazy"
                            className="aspect-square w-full bg-ground object-cover"
                        />
                        <div className="flex grow flex-col items-stretch justify-between gap-5">
                            <div className="flex flex-col items-start gap-1">
                                <h3 className="font-display text-[24px] font-semibold uppercase leading-[28px] text-ground md:text-[32px] md:leading-[36px]">
                                    {release.title}
                                </h3>
                                <span className="font-label text-label uppercase text-muted">{release.artist}</span>
                            </div>
                            <ExternalLink
                                href={release.buyLink}
                                className={`flex items-center justify-center border-2 border-solid border-ground px-5 py-3 font-body text-[15px] font-medium leading-[20px] text-ground transition-colors duration-200 hover:bg-ground hover:text-ink`}
                            >
                                Buy on Bandcamp
                            </ExternalLink>
                        </div>
                    </Reveal>
                ))}
            </ul>
        </section>
    );
}

export default function Downloads() {
    const currentUrl = window.location.href;
    const [modalRelease, setModalRelease] = useState(null);
    const closeModal = useCallback(() => setModalRelease(null), []);

    return (
        <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-ground font-body text-ink antialiased">
            <Meta
                title="Download | Zarek (COL)"
                description={description}
                keywords="zarek,zarek
                            dj,zarek (col),lady shake,zarek beatport,zarek music,zarek
                            spotify, zarek bandcamp"
                author="William Fernandez"
                ogUrl={currentUrl}
                ogTitle="Download | Zarek (COL)"
                ogDescription={description}
                ogImage="/og-image.jpg"
            />
            <SiteHeader />
            <main className="flex w-full flex-col">
                <PageHeading title="Download" label="Beatport · Bandcamp · Vinyl" />
                <section
                    aria-label="Featured releases"
                    className="flex w-full flex-col items-start gap-10 px-5 pb-14 md:px-12 md:pb-20 xl:flex-row xl:gap-12"
                >
                    {featuredReleases.map((release) => (
                        <FeaturedRelease
                            key={release.id}
                            release={release}
                            onChooseFormat={() => setModalRelease(release)}
                        />
                    ))}
                </section>
                <MoreReleases />
                <Bandcamp />
            </main>
            <Footer />
            <FormatModal
                open={Boolean(modalRelease)}
                onClose={closeModal}
                release={modalRelease ?? featuredReleases[1]}
            />
        </div>
    );
}
