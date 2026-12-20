import Meta from "../../components/MetaTag/Meta.jsx";
import HomeHero from "../../components/Home/HomeHero.jsx";
import MusicSection from "../../components/Home/MusicSection.jsx";
import LiveSetsTeaser from "../../components/Home/LiveSetsTeaser.jsx";
import BioTeaser from "../../components/Home/BioTeaser.jsx";
import Footer from "../../components/Footer/Footer.jsx";

// Evergreen on purpose: no release names, so it never needs updating.
const title = "Zarek (COL) | Official Website";
const description =
    "Zarek (COL) is a Colombian-born, London-based DJ and producer of groove-driven house and tech house with Latin roots. Music, live sets and bookings.";

export default function HomePage() {
    return (
        <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-ground font-body text-ink antialiased">
            <Meta
                title={title}
                description={description}
                keywords="zarek,zarek dj,zarek (col),lady shake,zarek music,zarek house,zarek tech house,
                mntrv records,let it happen,zarek spotify,zarek beatport,zarek live sets"
                author="William Fernandez"
                ogUrl="https://zarekmusic.com"
                ogTitle={title}
                ogDescription={description}
                ogImage="/og-image.jpg"
            />
            <HomeHero />
            <main className="flex w-full flex-col">
                <MusicSection />
                <LiveSetsTeaser />
                <BioTeaser />
            </main>
            <Footer bordered={false} />
        </div>
    );
}
