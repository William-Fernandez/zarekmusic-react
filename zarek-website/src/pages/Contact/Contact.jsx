import Meta from "../../components/MetaTag/Meta.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import SiteHeader from "../../components/ui/SiteHeader.jsx";
import PageHeading from "../../components/ui/PageHeading.jsx";
import Reveal from "../../components/ui/Reveal.jsx";
import { ExternalLink, focusRing } from "../../components/ui/SiteLink.jsx";
import { DiagonalCut } from "../../components/ui/Icons.jsx";
import ContactForm from "../../components/ContactForm/ContactForm.jsx";
import media from "../../data/media.js";

const description =
    "Contact Zarek (COL) for bookings, press and enquiries, or send him promos. Colombian-born, London-based DJ and producer of house and tech house.";

// Same addresses as the previous Contact page.
const bookingEmail = "zarekdj@gmail.com";
const promosUrl = "https://tstack.app/zarekcol";

const rowClass =
    "flex w-full flex-col items-start gap-4 border-b border-solid border-ink py-6 md:flex-row md:items-center md:justify-between md:gap-6 md:py-8";
const rowValue =
    "font-body text-[24px] font-medium leading-[32px] text-ink md:text-heading md:font-medium";

export default function Contact() {
    const currentUrl = window.location.href;
    return (
        <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-ground font-body text-ink antialiased">
            <Meta
                title="Contact | Zarek (COL)"
                description={description}
                keywords="zarek,zarek
                            dj,zarek (col),lady shake,zarek booking,zarek contact, zarek fee"
                author="William Fernandez"
                ogUrl={currentUrl}
                ogTitle="Contact | Zarek (COL)"
                ogDescription={description}
                ogImage="/og-image.jpg"
            />
            <SiteHeader />
            <main className="flex w-full flex-col">
                <PageHeading title="Contact" label="Bookings · Promos" />
                <section className="flex w-full flex-col items-start gap-12 px-5 pb-20 md:px-12 md:pb-32 lg:flex-row">
                    {/* Photo fills the left side on large screens only. */}
                    <Reveal className="relative hidden aspect-[4/5] w-[34%] max-w-[460px] flex-none overflow-hidden lg:block">
                        <img
                            src={media.contactImage}
                            alt="Zarek at the decks, headphones on"
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover"
                            style={{ objectPosition: "50% 30%" }}
                        />
                        <DiagonalCut className="absolute -left-[2px] -top-[2px] h-[262px] w-[152px] text-ground" />
                    </Reveal>

                    <div className="flex w-full min-w-0 grow flex-col items-start gap-16 lg:max-w-[860px] lg:ml-auto">
                        <Reveal className="flex w-full flex-col items-start">
                            <div className={rowClass}>
                                <div className="flex min-w-0 flex-col items-start gap-2">
                                    <span className="font-label text-label uppercase text-ink">
                                        Bookings &amp; enquiries
                                    </span>
                                    <span className={`${rowValue} break-all md:break-normal`}>{bookingEmail}</span>
                                </div>
                                <a
                                    href={`mailto:${bookingEmail}`}
                                    className={`flex flex-none items-center justify-center bg-amber px-7 py-4 font-body text-[15px] font-medium leading-[20px] text-ink transition-colors duration-200 hover:bg-ink hover:text-white ${focusRing}`}
                                >
                                    Email
                                </a>
                            </div>
                            <div className={rowClass}>
                                <div className="flex min-w-0 flex-col items-start gap-2">
                                    <span className="font-label text-label uppercase text-ink">Promos</span>
                                    <span className={rowValue}>Send via Trackstack</span>
                                </div>
                                <ExternalLink
                                    href={promosUrl}
                                    className="flex flex-none items-center justify-center border-2 border-solid border-ink px-7 py-3.5 font-body text-[15px] font-medium leading-[20px] text-ink transition-colors duration-200 hover:bg-ink hover:text-white"
                                >
                                    Send promos
                                </ExternalLink>
                            </div>
                        </Reveal>

                        <Reveal className="flex w-full flex-col items-start gap-8">
                            <div className="flex w-full border-b-2 border-solid border-ink pb-4">
                                <h2 className="font-label text-label uppercase text-ink">Or send a message</h2>
                            </div>
                            <ContactForm />
                        </Reveal>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
