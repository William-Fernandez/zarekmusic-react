import { useContext } from "react";
import { AudioPlayerContext } from "../context/contexts.js";

// { currentId, isPlaying, isLoading, position, duration, toggle(item), seek(ratio) }
export default function useAudioPlayer() {
    const player = useContext(AudioPlayerContext);
    if (!player) {
        throw new Error("useAudioPlayer must be used inside <AudioPlayerProvider>");
    }
    return player;
}
