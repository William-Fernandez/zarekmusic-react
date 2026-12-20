import { motion } from "framer-motion";
import BackgroundVideo from "../VideoBack/VideoBack.jsx";
import Navbar from "../Navbar/Navbar.jsx";
import SiteLink, { ExternalLink } from "../ui/SiteLink.jsx";
import { DiagonalCut } from "../ui/Icons.jsx";
import media from "../../data/media.js";
import socialLinks from "../../data/socialLinks.js";

const ease = [0.22, 1, 0.36, 1];

// Darkness of the black layer over the hero video (0 = none, 1 = solid black).
// Calms the flashing lights and keeps the white menu readable.
// The light diagonal panel sits above it and is not affected.
const HERO_VIDEO_OVERLAY_OPACITY = 0.4;

const facts = [
    { label: "SOUND", value: "Groove-driven house" },
    { label: "LABEL", value: "MNTRV Records" },
];

export default function HomeHero() {
    return (
        <section
            aria-label="Zarek"
            className="relative flex h-[740px] w-full flex-none items-start overflow-hidden bg-ground"
        >
            {/* Background video (shows faintly through the light panel on desktop) */}
            <BackgroundVideo
                mp4={media.heroVideoMp4}
                poster={media.heroVideoPoster}
                tintOpacity={HERO_VIDEO_OVERLAY_OPACITY}
                className="pointer-events-none absolute left-0 top-[300px] h-[440px] w-full overflow-hidden lg:top-0 lg:h-full"
                videoClassName="absolute inset-0 h-full w-full object-cover object-[50%_30%] lg:object-[70%_30%]"
                overlayClassName="absolute inset-x-0 top-0 hidden h-48 bg-gradient-to-b from-black/40 to-transparent lg:block"
            />

            {/* Light diagonal panel */}
            <DiagonalCut
                viewBox="0 0 932 860"
                path="M0 0h432l500 860H0Z"
                className="absolute left-0 top-0 hidden h-full w-[calc(30%+500px)] text-ground/90 lg:block"
            />
            <DiagonalCut
                viewBox="0 0 375 200"
                path="M0 0h120L0 200Z"
                className="absolute left-0 top-[300px] h-[200px] w-full text-ground/90 lg:hidden"
            />

            <h1 className="absolute left-5 top-6 w-[180px] lg:left-12 lg:top-10 lg:w-[280px]">
                <motion.img
                    src={media.logo}
                    alt="Zarek (COL)"
                    className="w-full"
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.4, ease }}
                />
            </h1>


            <motion.nav
                aria-label="Social media"
                className="absolute right-12 top-[100px] hidden items-center gap-4 lg:flex"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6, ease }}
            >
                {socialLinks.map((link) => (
                    <ExternalLink
                        key={link.name}
                        href={link.href}
                        className="-mx-2 -my-1 inline-flex min-w-[28px] justify-center px-2 py-1 font-label text-[11px] leading-[16px] text-white transition-colors duration-200 [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] hover:text-amber"
                    >
                        {link.name}
                    </ExternalLink>
                ))}
            </motion.nav>

            {/* Phones and tablets: menu and details stack in normal flow, so a
                menu that wraps onto two lines pushes the details down instead
                of overlapping them. Desktop: "contents" lets each one take its
                own position in the hero. */}
            <div className="absolute left-5 right-5 top-[124px] flex flex-col items-start gap-6 lg:contents">
            <Navbar className="w-full lg:absolute lg:right-12 lg:top-12 lg:w-auto" />

            <motion.div
                className="flex w-full max-w-[335px] flex-col items-start gap-5 lg:absolute lg:bottom-12 lg:left-12 lg:w-[360px] lg:max-w-none lg:gap-7"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease }}
            >
                <dl className="flex w-full flex-col items-start border-t border-solid border-ink">
                    {facts.map((fact) => (
                        <div
                            key={fact.label}
                            className="flex w-full items-baseline gap-6 border-b border-solid border-ink py-2 lg:py-3"
                        >
                            <dt className="w-16 flex-none font-label text-label text-ink">
                                {fact.label}
                            </dt>
                            <dd className="font-body text-[16px] font-medium leading-[24px] text-ink lg:text-[18px]">
                                {fact.value}
                            </dd>
                        </div>
                    ))}
                </dl>
                <SiteLink
                    to="/#music"
                    section="music"
                    className="hidden items-center justify-center border-2 border-solid border-ink px-7 py-3 font-body text-[15px] font-medium leading-[20px] text-ink transition-colors duration-200 hover:bg-ink hover:text-white lg:flex"
                >
                    Listen
                </SiteLink>
            </motion.div>
            </div>
        </section>
    );
}
