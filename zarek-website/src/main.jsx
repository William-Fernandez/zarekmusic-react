import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import "./index.css";
import RootLayout from "./components/RootLayout/RootLayout.jsx";
//Paginas del menu y error 404
import HomePage from "./pages/Home/Home.jsx";
import Bio from "./pages/Bio/Bio.jsx";
import LiveSets from "./pages/Live-Sets/Live-Sets.jsx";
import Downloads from "./pages/Download/Download.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";

const router = createBrowserRouter([
    {
        element: <RootLayout />,
        errorElement: <NotFound />,
        children: [
            {
                path: "/",
                element: <HomePage />,
            },
            {
                path: "/bio",
                element: <Bio />,
            },
            {
                // Music is now a section of the home page.
                path: "/music",
                element: <Navigate to={{ pathname: "/", hash: "#music" }} replace />,
            },
            {
                path: "/live-sets",
                element: <LiveSets />,
            },
            {
                path: "/download",
                element: <Downloads />,
            },
            {
                path: "/contact",
                element: <Contact />,
            },
            {
                path: "*",
                element: <NotFound />,
            },
        ],
    },
]);

export const App = () => <RouterProvider router={router} />;

const root = createRoot(document.getElementById("root"));
root.render(
    <StrictMode>
        <App />
    </StrictMode>,
);
