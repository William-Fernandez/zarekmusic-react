// Download page content. Release covers and buy links come from the existing
// bearportData.js and bandcampData.js; this file only adds what the new
// design needs.
import media from "./media.js";
import beatportData from "./bearportData.js";
import { latestRelease } from "./musicData.js";

const mamboleando = beatportData.find((r) => r.title === "Mamboleando");

// Checked on Beatport (artist link on the Mamboleando release page).
export const beatportArtistUrl = "https://www.beatport.com/artist/zarek-col/960639";
// Root of the existing Bandcamp release links; checked that it loads.
export const bandcampUrl = "https://zarekcol.bandcamp.com/";

export const featuredReleases = [
    {
        id: "let-it-happen",
        tag: "Latest release",
        title: "Let It Happen",
        meta: "Zarek (COL) · Hot Honey · Spicy Groove",
        cover: media.latestReleaseCover,
        buy: {
            label: "Buy on Beatport",
            href: latestRelease.listenOn.find((s) => s.name === "Beatport").href,
        },
    },
    {
        id: "mamboleando",
        tag: "On vinyl",
        highlightTag: true,
        title: "Mamboleando",
        meta: "Zarek (COL) · MNTRV Records · Vinyl + Digital",
        cover: mamboleando.image,
        // "Buy" opens a pop-up to choose the format.
        formats: [
            {
                name: "Vinyl",
                detail: "Physical copy",
                href: "https://elasticstage.com/mntrvrecords/releases/mamboleando-singleep",
            },
            {
                name: "Digital",
                detail: "Beatport",
                href: mamboleando.buyLink,
            },
        ],
    },
];

// "More releases" list, in the order of the approved design.
const moreOrder = ["Groove Is The Sauce", "Lady Shake EP", "Jazzeado", "Jiggle", "Good Time"];
export const moreReleases = moreOrder
    .map((title) => beatportData.find((r) => r.title === title))
    .filter(Boolean)
    .map((r) => {
        const others = r.artist
            .split("&")
            .map((name) => name.trim())
            .filter((name) => name !== "Zarek (COL)");
        return {
            id: r.id,
            title: r.title,
            cover: r.image,
            meta: [others.length ? `with ${others.join(" & ")}` : null, r.label]
                .filter(Boolean)
                .join(" · "),
            href: r.buyLink,
        };
    });
