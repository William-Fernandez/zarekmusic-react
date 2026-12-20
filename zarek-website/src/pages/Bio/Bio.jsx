import { Fragment } from "react";
import Meta from "../../components/MetaTag/Meta.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import SiteHeader from "../../components/ui/SiteHeader.jsx";
import PageHeading from "../../components/ui/PageHeading.jsx";
import Reveal from "../../components/ui/Reveal.jsx";
import { ExternalLink } from "../../components/ui/SiteLink.jsx";
import { DiagonalCut } from "../../components/ui/Icons.jsx";
import media from "../../data/media.js";
import {
    bioClosing,
    bioFacts,
    bioIntro,
    bioStory,
    playedAt,
    sharedStageWith,
    supportedBy,
} from "../../data/bioData.js";

const description =
    "The story of Zarek (COL), Colombian-born, London-based DJ and producer: his path in house and tech house, his releases and the artists who support him.";

const listHeading =
    "font-display text-[36px] font-semibold uppercase leading-[38px] text-ink md:text-[40px] md:leading-[44px] lg:text-[48px] lg:leading-[48px]";
const listItem =
    "font-body text-[21px] font-medium leading-[28px] text-ink md:text-[26px] md:leading-[34px]";
const sideLabel = "flex-none font-label text-label uppercase";

function Intro() {
    return (
        <section className="flex w-full flex-col items-stretch gap-8 px-5 pb-16 md:flex-row md:gap-12 md:px-12 md:pb-24">
            <Reveal className="flex min-w-0 grow shrink-0 basis-0 flex-col items-start justify-between gap-12">
                <p className="font-body text-[26px] leading-[34px] tracking-[-0.01em] text-ink md:text-[32px] md:leading-[42px] lg:text-[44px] lg:leading-[54px]">
                    {bioIntro}
                </p>
                <dl className="flex w-full flex-col items-start border-t border-solid border-ink">
                    {bioFacts.map((fact) => (
                        <div
                            key={fact.label}
                            className="flex w-full items-baseline gap-6 border-b border-solid border-ink py-3"
                        >
                            <dt className={`w-20 ${sideLabel} text-ink`}>{fact.label}</dt>
                            <dd className="font-body text-[18px] font-medium leading-[26px] text-ink">
                                {fact.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </Reveal>
            <Reveal
                delay={0.1}
                className="relative aspect-[4/5] w-full flex-none self-start overflow-hidden md:w-[44%] xl:w-[560px]"
            >
                <img
                    src={media.bioPortrait}
                    alt="Portrait of Zarek seated in a dark studio"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: media.bioPortraitPosition }}
                />
                <DiagonalCut className="absolute -left-[2px] -top-[2px] h-[192px] w-[112px] text-ground md:h-[348px] md:w-[202px]" />
            </Reveal>
        </section>
    );
}

// Paragraph after which the photo appears on phones (2 = the London paragraph).
const STORY_PHOTO_AFTER = 2;

function StoryPhoto() {
    return (
        <Reveal className="aspect-[4/5] w-full overflow-hidden bg-ink">
            <img
                src={media.bioStoryImage}
                alt="Zarek at the decks, seen from behind, with his name on the banner above"
                loading="lazy"
                className="h-full w-full object-cover"
                style={{ objectPosition: "50% 25%" }}
            />
        </Reveal>
    );
}

function Story() {
    return (
        <section
            aria-labelledby="story-heading"
            className="flex w-full flex-col items-start gap-10 px-5 pb-16 md:flex-row md:gap-12 md:px-12 md:pb-28"
        >
            {/* Left column: label, then a photo that stays in view while the story scrolls (desktop). */}
            <div className="flex flex-none flex-col items-start gap-6 md:w-[200px] md:self-stretch lg:w-[380px]">
                <h2 id="story-heading" className={`${sideLabel} pt-2 text-ink`}>
                    Story
                </h2>
                <div className="sticky top-8 hidden w-full md:block">
                    <StoryPhoto />
                </div>
            </div>
            <div className="flex min-w-0 grow shrink-0 basis-0 flex-col items-start gap-7">
                {bioStory.map((parts, i) => (
                    <Fragment key={i}>
                    <Reveal
                        as="p"
                        className="max-w-[680px] font-body text-[17px] leading-[28px] text-ink md:text-[19px] md:leading-[31px]"
                    >
                        {parts.map((part) =>
                            typeof part === "string" ? (
                                part
                            ) : (
                                <ExternalLink
                                    key={part.href}
                                    href={part.href}
                                    className="font-medium underline underline-offset-4 transition-colors duration-200 hover:text-amber"
                                >
                                    {part.link}
                                </ExternalLink>
                            ),
                        )}
                    </Reveal>
                    {/* Phones: the photo once, after the London paragraph. */}
                    {i === STORY_PHOTO_AFTER && (
                        <div className="w-full py-2 md:hidden">
                            <StoryPhoto />
                        </div>
                    )}
                    </Fragment>
                ))}
                <Reveal
                    as="p"
                    className="max-w-[680px] pt-2 font-body text-[20px] font-medium leading-[28px] text-ink md:text-[24px] md:leading-[32px]"
                >
                    {bioClosing}
                </Reveal>
            </div>
        </section>
    );
}

function Credits() {
    return (
        <section className="flex w-full flex-col items-start gap-14 px-5 pb-16 md:flex-row md:gap-12 md:px-12 md:pb-28">
            <Reveal className="flex w-full min-w-0 grow shrink-0 basis-0 flex-col items-start gap-6">
                <div className="flex flex-col items-start gap-2">
                    <h2 className={listHeading}>His music, played at</h2>
                    <span className={`${sideLabel} text-ink`}>Through support from artists on the circuit</span>
                </div>
                <ul className="flex w-full flex-col items-start border-t-2 border-solid border-ink">
                    {playedAt.map((item) => (
                        <li
                            key={item.venue}
                            className="flex w-full items-baseline justify-between gap-4 border-b border-solid border-ink py-4"
                        >
                            <span className={listItem}>{item.venue}</span>
                            <span className={`${sideLabel} text-ink`}>{item.place}</span>
                        </li>
                    ))}
                    <li className={`w-full py-4 ${sideLabel} text-ink`}>And many more</li>
                </ul>
            </Reveal>
            <Reveal delay={0.1} className="flex w-full min-w-0 grow shrink-0 basis-0 flex-col items-start gap-6">
                {/* Bottom padding lines this list up with the one on the left (desktop). */}
                <h2 className={`${listHeading} md:pb-6`}>Shared the stage with</h2>
                <ul className="flex w-full flex-col items-start border-t-2 border-solid border-ink">
                    {sharedStageWith.map((names) => (
                        <li key={names} className={`w-full border-b border-solid border-ink py-4 ${listItem}`}>
                            {names}
                        </li>
                    ))}
                    <li className={`w-full py-4 ${sideLabel} text-ink`}>Among others</li>
                </ul>
            </Reveal>
        </section>
    );
}

function SupportedBy() {
    return (
        <section
            aria-labelledby="supported-heading"
            className="flex w-full flex-col items-start gap-6 bg-ink px-5 py-16 md:flex-row md:gap-12 md:px-12 md:py-24"
        >
            <h2 id="supported-heading" className={`${sideLabel} text-muted md:w-[200px] md:pt-3 lg:w-[380px]`}>
                Supported by
            </h2>
            <Reveal className="flex min-w-0 grow shrink-0 basis-0 flex-col items-start gap-6">
                <p className="font-display text-[34px] font-semibold uppercase leading-[40px] text-ground md:text-[44px] md:leading-[52px] lg:text-[56px] lg:leading-[64px]">
                    {supportedBy.map((name, i) => (
                        <span key={name}>
                            <span className="whitespace-nowrap">
                                {name}
                                {i < supportedBy.length - 1 && "\u00a0·"}
                            </span>
                            {i < supportedBy.length - 1 && " "}
                        </span>
                    ))}
                </p>
                <span className="font-display text-[24px] font-semibold uppercase leading-[30px] text-muted md:text-[32px] md:leading-[40px]">
                    And many more
                </span>
            </Reveal>
        </section>
    );
}

export default function Bio() {
    const currentUrl = window.location.href;
    return (
        <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-ground font-body text-ink antialiased">
            <Meta
                title="Bio | Zarek (COL)"
                description={description}
                keywords="zarek,zarek
                dj,zarek (col),lady shake,zarek bio,zarek music,zarek
                biography"
                author="William Fernandez"
                ogUrl={currentUrl}
                ogTitle="Bio | Zarek (COL)"
                ogDescription={description}
                ogImage="/og-image.jpg"
            />
            <SiteHeader />
            <main className="flex w-full flex-col">
                <PageHeading title="Bio" label="DJ and producer · Cali / London" />
                <Intro />
                <Story />
                <Credits />
                <SupportedBy />
            </main>
            <Footer />
        </div>
    );
}
