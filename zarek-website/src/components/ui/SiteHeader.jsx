import { Link, useLocation } from "react-router-dom";
import SiteLink, { focusRing } from "./SiteLink.jsx";
import media from "../../data/media.js";
import navLinks from "../../data/navLinks.js";

// Header for the inner pages (Bio, Live Sets, Download, Contact):
// logo on the left, menu on the right, the current page underlined in amber.
// On phones the menu sits under the logo.
export default function SiteHeader() {
    const { pathname } = useLocation();

    return (
        <header className="relative z-20 flex w-full flex-col items-start gap-5 px-5 py-6 md:flex-row md:items-center md:justify-between md:gap-8 md:px-12 md:py-8">
            <Link to="/" className={`flex-none ${focusRing}`}>
                <img src={media.logo} alt="Zarek, home" className="w-[110px] md:w-[120px]" />
            </Link>
            <nav aria-label="Primary navigation">
                <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 md:gap-8">
                    {navLinks.map((link) => {
                        const isCurrent = link.to === pathname;
                        return (
                            <li key={link.to}>
                                <SiteLink
                                    to={link.to}
                                    section={link.section}
                                    aria-current={isCurrent ? "page" : undefined}
                                    className={`group relative -mx-1 inline-flex px-1 py-1 font-body text-[14px] leading-[20px] text-ink md:text-[15px] ${
                                        isCurrent ? "font-medium" : ""
                                    }`}
                                >
                                    {link.label}
                                    <span
                                        aria-hidden="true"
                                        className={`absolute -bottom-0.5 inset-x-1 h-0.5 origin-left bg-amber transition-transform duration-300 ${
                                            isCurrent ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                                        }`}
                                    />
                                </SiteLink>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </header>
    );
}
