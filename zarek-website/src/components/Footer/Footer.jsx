import PropTypes from "prop-types";
import { useLocation } from "react-router-dom";
import SiteLink, { ExternalLink } from "../ui/SiteLink.jsx";
import socialLinks from "../../data/socialLinks.js";

const bigLinks = [
    { label: "Download", to: "/download" },
    { label: "Contact / Bookings", to: "/contact" },
];

// Site footer. The large links skip the page you are already on.
function Footer({ bordered = true }) {
    const { pathname } = useLocation();
    const links = bigLinks.filter((link) => link.to !== pathname);

    return (
        <footer
            className={`relative z-10 flex w-full flex-col items-start gap-12 bg-ink px-5 pt-16 pb-10 md:gap-20 md:px-12 md:pt-24 ${
                bordered ? "border-t border-solid border-line" : ""
            }`}
        >
            <nav
                aria-label="Footer"
                className="flex w-full flex-col items-start gap-4 md:flex-row md:justify-between md:gap-12"
            >
                {links.map((link) => (
                    <SiteLink
                        key={link.to}
                        to={link.to}
                        className="font-display text-[56px] font-semibold uppercase leading-[60px] text-ground transition-colors duration-200 hover:text-amber md:text-[64px] md:leading-[64px] lg:text-[96px] lg:leading-[96px]"
                    >
                        {link.label}
                    </SiteLink>
                ))}
            </nav>
            <div className="flex w-full flex-wrap items-center gap-x-6 gap-y-3 border-t border-solid border-line pt-8 md:gap-x-10">
                <nav aria-label="Social media" className="contents">
                    {socialLinks.map((link) => (
                        <ExternalLink
                            key={link.name}
                            href={link.href}
                            className="-mx-2 -my-2 inline-flex min-w-[28px] justify-center px-2 py-2 font-body text-body text-ground transition-colors duration-200 hover:text-amber"
                        >
                            {link.name}
                        </ExternalLink>
                    ))}
                </nav>
                <span className="grow basis-full font-label text-label text-muted md:basis-0 md:text-right">
                    LONDON / CALI, CO
                </span>
            </div>
            <p className="font-label text-label text-muted">
                Designed by William Fernández © Copyright {new Date().getFullYear()} | All rights reserved
            </p>
        </footer>
    );
}

Footer.propTypes = {
    bordered: PropTypes.bool,
};

export default Footer;
