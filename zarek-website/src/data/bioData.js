// Content of the Bio page, as approved in the Subframe design.
// The story is the original biography with the agreed edits (Sound wording,
// shorter second paragraph). Facts, venues and artists are unchanged from
// the original biography text.

export const bioIntro =
    "William Andrés Fernández Noriega, stage name Zarek - DJ and producer, born on October 14, 1997 in Cali - Colombia.";

export const bioFacts = [
    { label: "Sound", value: "Groove-driven house with Latin roots" },
    { label: "Label", value: "MNTRV Records, founded 2025" },
    { label: "Based", value: "London" },
];

export const labelUrl = "https://mntrvrecords.com/"; // from the original Bio page

// Each paragraph is a list of parts so the label name can be a link.
export const bioStory = [
    [
        "Zarek's sound is rooted in house and tech house: groove-driven, with very marked rhythms shaped by his Latin heritage. His foundations come from the UK's underground techno and tech house scene, where his career took off, and that range still comes through when the room calls for it, from afro house moments to darker, techno-leaning sets for the right crowd.",
    ],
    [
        "His music has been played around the world, from private parties to festivals such as Music On in Amsterdam and Space Miami, with support from prominent artists in the scene.",
    ],
    [
        'In July 2016, Zarek moved to London, UK, where he lived for 2 years. His first international performance was at Tramp Club London in 2016, where he held his first DJ residency. He then went on to secure an additional residency at Club Aquarium in Old Street as well as performing at multiple events such as "The Movie" and "Movimento". Internationally, Zarek has also performed at private events across Italy, Spain, Colombia and Poland.',
    ],
    [
        "In 2018, Zarek returned to Colombia, where he hit the ground running. Since then he has played city to city (Cartagena, Medellin, Bogota, Popayán, Santander), in some of Colombia's most renowned clubs, securing multiple residencies across his hometown, Cali.",
    ],
    [
        "Now based in London, Zarek's recent time in Colombia was spent collaborating with influential artists in the vibrant Colombian music scene, pushing creative boundaries in his production, with new music on the way.",
    ],
    [
        "In 2025, Zarek launched his own record label, ",
        { link: "MNTRV Records", href: labelUrl },
        ", marking a major milestone in his career as both an artist and entrepreneur.",
    ],
];

export const bioClosing = "Stay tuned for what's coming next!";

export const playedAt = [
    { venue: "Music On", place: "Amsterdam" },
    { venue: "Space", place: "Miami" },
    { venue: "Partai", place: "Venezuela" },
    { venue: "Cocoa", place: "Spain" },
];

export const sharedStageWith = [
    "Francesco Poggi · Mahony",
    "Michael Bibi · Joseph Capriatti",
    "Steve Aguirre · Sebastian Ledher",
    "Angy M · Cassimm · Insolentes",
];

export const supportedBy = [
    "Manda Moor",
    "Mason Collective",
    "Miguelle & Tons",
    "Ale De Tuglie",
    "AJ Christou",
    "Vito (UK)",
    "Moreno & Prieto",
    "Rel3r",
];
