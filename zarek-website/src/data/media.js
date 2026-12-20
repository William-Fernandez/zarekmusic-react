// Central list of the photos, covers and video used across the site.
// To swap an image, change the import on the matching line below.
// Placements follow the new Subframe designs. Original files are never
// edited; the site loads smaller web copies instead: "-1200" photos
// (1200px wide) and "-800" covers in Catalogo/ (800×800).
// DSC04025-web.webp is a smaller copy of DSC04025.webp.

import logo from "../assets/img/logo.webp";
import zarekLive from "../assets/img/zarek-live.jpg";
// Party-Video-web.mp4: 720p copy of Party-Video.mp4 (2.8 MB instead of 6.8 MB,
// no visible difference; the original is kept unchanged).
import partyVideoMp4 from "../assets/video/Party-Video-web.mp4";

import { videoSets } from "./liveSetsData.js";
import letItHappenCover from "../assets/img/Catalogo/let-it-happen-coverart.webp";

// Redesign photo collection (src/assets/img/Redesign/)
import portraitSofa from "../assets/img/Redesign/DarkBackgroundSofa.webp"; // seated portrait, dark studio
import boothHeadphones from "../assets/img/Redesign/Spicy_26-1200.webp"; // close, headphones on, red light
import boothFromBehind from "../assets/img/Redesign/Spicy_67-1200.webp"; // from behind, ZAREK banner above
import boothCrowd from "../assets/img/Redesign/Spicy_76-1200.webp"; // at the decks with the crowd around him

const featuredVideo = videoSets[0];

// Frames YouTube publishes for every video (1280×720).
// frame: "default" = the video's main thumbnail; "1", "2", "3" = frames
// YouTube takes from early, middle and late in the video.
const youtubeThumbnail = (id, frame = "default") =>
    `https://i.ytimg.com/vi/${id}/maxres${frame}.jpg`;

const media = {
    logo,

    // ── Home ──────────────────────────────────────────────
    // Hero: the Party video. Its poster is the video's own still frame.
    heroVideoMp4: partyVideoMp4,
    heroVideoPoster: zarekLive,

    // Music
    latestReleaseCover: letItHappenCover,

    // Live Sets feature (shown until the video is played): a frame from the
    // video itself, so it shows what plays. Frame 3 (Zarek in profile at the
    // decks) was chosen over the main thumbnail, which shows the crowd.
    liveSetFeatureImage: youtubeThumbnail(featuredVideo.youtubeId, "3"),

    // Bio teaser: photo beside the short bio
    homeBioImage: boothCrowd, // Spicy_76, at the decks with the crowd around him

    // ── Bio (new design) ──────────────────────────────────
    // Portrait in the intro, beside the name and the Sound / Label / Based list.
    bioPortrait: portraitSofa,
    bioPortraitPosition: "50% 45%", // keeps his face and the sofa centred in the tall frame
    // Beside the story (stays in view while reading on desktop).
    bioStoryImage: boothFromBehind, // Spicy_67, from behind with the ZAREK banner

    // ── Live Sets page ────────────────────────────────────
    // Each video shows a frame from the video itself.
    liveSetsFeaturedVideoImage: youtubeThumbnail(featuredVideo.youtubeId, "3"), // same frame as the Home
    liveSetsEarlierVideoImage: youtubeThumbnail(videoSets[1].youtubeId), // the video's main thumbnail

    // ── Contact (optional, decided when that page is built) ──
    // Could fill the empty left side beside the contact rows on desktop.
    contactImage: boothHeadphones,

    // Download: no photo. That page is driven by release covers.
    // Not placed right now (kept in src/assets/img/Redesign/):
    //   Spicy_50.webp (hands on the mixer), DSC04025-web.webp (stage + crowd;
    //   used for the share image below).
    // Share image for links (WhatsApp, Instagram…): public/og-image.jpg,
    // a 1200×630 crop of DSC04025, referenced in index.html.

};

export default media;
