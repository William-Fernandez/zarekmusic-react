import PageTitle from "../../PageTitle/PageTitle.jsx";
import DigitalStores from "../DigitalStores/DigitalStores.jsx";
import imgRelease from "../../../assets/img/Catalogo/let-it-happen-coverart.webp";

export default function ReleaseText() {
    return (
        <div className="flex flex-col items-center md:items-start md:justify-center mt-5 md:my-0 h-max lg:h-2/4 lg:py-6 px-4 md:px-12 bg-black/70 backdrop-blur-sm md:rounded-[0_50px_50px_0] md:border-r-2">
            <PageTitle
                title="New release"
                textPosition="start"
                decoration={"decoration-[#EA6625]"}
            />
            <h3 className="text-2xl text-white mt-3 mb-6 font-bold">
                Out Now !
            </h3>
            <div className="h-56 w-56 md:hidden">
                <img
                    src={imgRelease}
                    alt="Let It Happen Cover Art"
                    className="w-full h-full"
                />
            </div>
            <p className="text-white mt-3 text-center text-sm md:text-base md:text-start">
                <strong className="text-[#EA6625]">
                    {" "}
                    <em>Let It Happen</em>
                </strong>{" "}
                is my contribution to{" "}
                <strong className="text-[#EA6625]">Hot Honey</strong>, a
                compilation album by Ibiza-based label{" "}
                <strong className="text-[#EA6625]">Spicy Groove</strong>,
                created as a celebration of summer and the energy that comes
                with it. Blending club-ready house grooves with high-energy
                moments, the track brings a different side of my sound as a
                producer. It&apos;s also a style I&apos;ve wanted to explore for
                a long time, so taking on that challenge and finally bringing it
                to life made this release particularly special to me. At its
                heart, the track is about embracing the moment, letting go of
                overthinking and simply enjoying what&apos;s happening around
                you. I&apos;m really happy to be part of this project and
                excited to share it with you.
                <br /> <br />
                Now available on Beatport, Spotify, Apple Music, Deezer, and all
                major streaming platforms.
            </p>
            <div className="md:mt-2 pt-3 pb-7 md:pt-3 flex flex-col md:flex-row items-center">
                <p className="md:mr-10 text-lg md:text-xl text-white font-bold">
                    Listen Here:
                </p>
                <DigitalStores />
            </div>
        </div>
    );
}
