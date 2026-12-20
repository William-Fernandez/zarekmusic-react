import Reveal from "../ui/Reveal.jsx";
import SiteLink from "../ui/SiteLink.jsx";
import media from "../../data/media.js";

export default function BioTeaser() {
    return (
        <section
            aria-labelledby="bio-teaser-heading"
            className="relative z-10 flex w-full flex-col items-start gap-6 bg-ground px-5 pb-20 pt-16 md:flex-row md:gap-12 md:px-12 md:pb-28 md:pt-24"
        >
            <div className="flex flex-none flex-col items-start gap-6 md:w-[290px] md:pt-4">
                <h2 id="bio-teaser-heading" className="font-label text-label text-ink">
                    BIO
                </h2>
                <Reveal className="hidden aspect-[4/5] w-full overflow-hidden md:block">
                    <img
                        src={media.homeBioImage}
                        alt="Zarek at the decks with the crowd around him"
                        loading="lazy"
                        className="h-full w-full object-cover"
                        style={{ objectPosition: "50% 35%" }}
                    />
                </Reveal>
            </div>
            <Reveal className="flex max-w-[820px] grow shrink-0 basis-0 flex-col items-start gap-6 md:gap-10">
                <p className="font-body text-[24px] leading-[32px] tracking-[-0.01em] text-ink md:text-[32px] md:leading-[42px] lg:text-[40px] lg:leading-[50px]">
                    Born in Cali, Colombia, Zarek makes groove-driven house music
                    shaped by his Latin heritage and very marked rhythms. His music
                    has been played from Music On in Amsterdam to Space Miami, and
                    in 2025 he launched his own label, MNTRV Records.
                </p>
                <SiteLink
                    to="/bio"
                    className="font-body text-[16px] font-medium leading-[24px] text-ink underline underline-offset-4 transition-colors duration-200 hover:text-amber"
                >
                    Read the bio
                </SiteLink>
            </Reveal>
        </section>
    );
}
