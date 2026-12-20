// Live sets. Audio sets play from the existing SoundCloud playlist
// (playlist 1374578107, the one the previous site embedded), by position.

export const liveSetsPlaylistUrl =
    "https://api.soundcloud.com/playlists/1374578107";

export const soundcloudProfileUrl = "https://soundcloud.com/zarek-dj";

// Same order as the SoundCloud playlist.
export const audioSets = [
    { id: "set-tantra-ibiza", playlistIndex: 0, title: "Spicy Groove - Tantra Ibiza 26.06.26" },
    { id: "set-back-to-the-roots", playlistIndex: 1, title: "Back To The Roots (B2B with Thiago) | Tech House Live Set – Cali Colombia 2025" },
    { id: "set-once-once", playlistIndex: 2, title: "Camilo Becerra B2B Zarek (COL) Once Once VIP Session" },
    { id: "set-flavors-and-colors", playlistIndex: 3, title: "Steve Aguirre B2B Zarek (COL) - After Flavors And Colors Cali 2023" },
    { id: "set-mode-london", playlistIndex: 4, title: "11 - 05 Mode London - Zarek (COL)" },
    { id: "set-michael-bibi", playlistIndex: 5, title: "Zarek - Michael Bibi - NOV5 - 2021" },
    { id: "set-that-night", playlistIndex: 6, title: "That Night - 19 - 12 - 21" },
    { id: "set-sessions-4", playlistIndex: 7, title: "Zarek's Sessions #4 - UNIFIED" },
];

export const videoSets = [
    {
        id: "video-exit-club-2025",
        title: "Live Set Tech House Zarek at Exit Club Live Sessions 2025 · Cali, Colombia",
        youtubeId: "236D8SgldsE",
        youtubeUrl: "https://youtu.be/236D8SgldsE?si=mkfJOH1to2QdtbLw",
        playsOnSite: true, // plays in place on the site
    },
    {
        id: "video-inzide-2021",
        title: "Live @inzide.studio - 15/11/21 - Cali - Colombia",
        youtubeId: "Ak8FIUJAn84",
        youtubeUrl: "https://www.youtube.com/watch?v=Ak8FIUJAn84&t=4s",
        // YouTube blocks this video from playing inside other websites
        // ("This video is unavailable"), so its button opens it on YouTube.
        // Set to true if embedding is allowed again in YouTube Studio.
        playsOnSite: false,
    },
];

export const totalSets = audioSets.length + videoSets.length;
