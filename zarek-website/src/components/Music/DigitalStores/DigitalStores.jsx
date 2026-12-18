import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faSpotify,
    faApple,
    faYoutube,
    faDeezer,
    faSoundcloud,
} from "@fortawesome/free-brands-svg-icons";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";

export default function DigitalStores() {
    return (
        <nav
            aria-label="Streaming and download platforms"
            className="z-20 flex justify-center items-center gap-3 mx-2 text-zinc-300"
        >
            <a
                href="https://www.beatport.com/es/track/let-it-happen/31548487"
                target="_blank"
                aria-label="Buy on Beatport"
                title="Beatport"
                rel="noopener noreferrer"
            >
                <FontAwesomeIcon
                    icon={faCartShopping}
                    className="hover:scale-125 transition duration-300 hover:text-[#FEC600]"
                    size="xl"
                />
            </a>
            <a
                href="https://open.spotify.com/intl-es/track/3U5jYIbzAQ4DEF8p33max1?si=4d2e3f23b1764d62"
                target="_blank"
                aria-label="Listen on Spotify"
                title="Spotify"
                rel="noopener noreferrer"
            >
                <FontAwesomeIcon
                    icon={faSpotify}
                    className="hover:scale-125 transition duration-300 hover:text-[#FEC600]"
                    size="xl"
                />
            </a>
            <a
                href="https://music.apple.com/gb/song/let-it-happen/6842164252"
                target="_blank"
                aria-label="Listen on Apple Music"
                rel="noopener noreferrer"
                title="Apple Music"
            >
                <FontAwesomeIcon
                    icon={faApple}
                    className="hover:scale-125 transition duration-300 hover:text-[#FEC600]"
                    size="xl"
                />
            </a>
            <a
                href="https://www.youtube.com/watch?v=CzZco57nFSc"
                target="_blank"
                aria-label="Watch on YouTube"
                rel="noopener noreferrer"
                title="Youtube"
            >
                <FontAwesomeIcon
                    icon={faYoutube}
                    className="hover:scale-125 transition duration-300 hover:text-[#FEC600]"
                    size="xl"
                />
            </a>
            <a
                href="https://link.deezer.com/s/35gXXK0wt8ljmtj1p66zJ"
                target="_blank"
                aria-label="Listen on Deezer"
                rel="noopener noreferrer"
                title="Deezer"
            >
                <FontAwesomeIcon
                    icon={faDeezer}
                    className="hover:scale-125 transition duration-300 hover:text-[#FEC600]"
                    size="xl"
                />
            </a>
            <a
                href="https://on.soundcloud.com/cf8FIKqO9OKcbvXvd5"
                target="_blank"
                aria-label="Listen on SoundCloud"
                rel="noopener noreferrer"
                title="SoundCloud"
            >
                <FontAwesomeIcon
                    icon={faSoundcloud}
                    className="hover:scale-125 transition duration-300 hover:text-[#FEC600]"
                    size="xl"
                />
            </a>
        </nav>
    );
}
