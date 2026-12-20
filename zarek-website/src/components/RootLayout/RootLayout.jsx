import { Outlet } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import SmoothScroll from "../SmoothScroll/SmoothScroll.jsx";
import AudioPlayerProvider from "../AudioPlayer/AudioPlayerProvider.jsx";

// Wraps every page: smooth scrolling, scroll position on navigation,
// the shared SoundCloud player, and reduced-motion support for animations.
export default function RootLayout() {
    return (
        <MotionConfig reducedMotion="user">
            <SmoothScroll>
                <AudioPlayerProvider>
                    <Outlet />
                </AudioPlayerProvider>
            </SmoothScroll>
        </MotionConfig>
    );
}
