// Music shown on the home page. Spotify is the main platform for releases.
//
// spotifyUrl: the track on Spotify. The track IDs come from Zarek's official
//   artist profile (open.spotify.com/artist/6cgXehGf1YZxl0Tv4ZOZXD), and each
//   title was confirmed with Spotify's own lookup (Dec 2026).
//   If a link is missing, set it to null with a "// PENDING: Spotify link"
//   note. Never guess a URL. The row then shows only its other links, or
//   plain text with no Play button if there are none.
// beatportUrl: buy link, shown as its own "BEATPORT ↗" link.
//
// Let It Happen keeps its in-site player (SoundCloud), which plays the full
// track; Spotify only lets embedded players play 30-second previews to
// visitors who are not logged in, so Spotify is used as a link instead.

export const latestRelease = {
    id: "let-it-happen",
    title: "Let It Happen",
    meta: "Out now · Hot Honey · Spicy Groove",
    description:
        "Let It Happen is my contribution to Hot Honey, a compilation album by Ibiza-based label Spicy Groove, created as a celebration of summer and the energy that comes with it. At its heart, the track is about embracing the moment, letting go of overthinking and simply enjoying what's happening around you.",
    // Resolved from the previous site's SoundCloud short link (on.soundcloud.com/cf8FIKqO9OKcbvXvd5)
    soundcloudUrl:
        "https://soundcloud.com/spicygrooveibiza/zarek-col-let-it-happen-radio-edit-10",
    listenOn: [
        {
            name: "Spotify",
            href: "https://open.spotify.com/intl-es/track/3U5jYIbzAQ4DEF8p33max1?si=4d2e3f23b1764d62",
        },
        {
            name: "Beatport",
            href: "https://www.beatport.com/es/track/let-it-happen/31548487",
        },
        {
            name: "Apple Music",
            href: "https://music.apple.com/gb/song/let-it-happen/6842164252",
        },
        {
            name: "Deezer",
            href: "https://link.deezer.com/s/35gXXK0wt8ljmtj1p66zJ",
        },
    ],
};

export const selectedTracks = [
    {
        id: "lady-shake",
        title: "Lady Shake",
        label: "Concept Groove",
        spotifyUrl: "https://open.spotify.com/track/1NaKPT5rU7DWcq88Aa6Vxy",
        beatportUrl: "https://www.beatport.com/release/lady-shake-ep/4456018",
    },
    {
        id: "that-feeling",
        title: "That Feeling",
        label: null,
        spotifyUrl: "https://open.spotify.com/intl-es/track/4fKAIX2HId6W3mFTNtVYZA?si=0c18a527fa1c4464",
        beatportUrl: "https://www.beatport.com/es/track/that-feeling/19352549",
    },
    {
        id: "ven-paca",
        title: "Ven Pa'ca",
        label: null,
        spotifyUrl: "https://open.spotify.com/track/6YMND7Ynuo2ofse59iYNsW",
        beatportUrl: "https://www.beatport.com/es/track/ven-paca/22023607",
    },
    {
        id: "groove-is-the-sauce",
        title: "Groove Is The Sauce",
        label: "MNTRV Records",
        spotifyUrl: "https://open.spotify.com/track/3BxbLPmWu1UjzoivqbQuPm",
        beatportUrl: "https://www.beatport.com/es/release/groove-is-the-sauce/7019745",
    },
    {
        id: "mamboleando",
        title: "Mamboleando",
        label: "MNTRV Records",
        spotifyUrl: "https://open.spotify.com/track/29E7VAdqCTRRL8OtUFI38P",
        beatportUrl: "https://www.beatport.com/es/release/mamboleando/5178931",
    },
];
