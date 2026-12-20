import PropTypes from "prop-types";
import SiteLink from "../ui/SiteLink.jsx";
import navLinks from "../../data/navLinks.js";

// Home page menu: sits over the hero (white on the video on desktop,
// dark on the light panel on phones and tablets).
export default function Navbar({ className = "" }) {
    return (
        <nav aria-label="Primary navigation" className={className}>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 lg:gap-8">
                {navLinks.map((link) => (
                    <li key={link.to}>
                        <SiteLink
                            to={link.to}
                            section={link.section}
                            className="group relative -mx-1 inline-flex px-1 py-1 font-body text-[14px] leading-[20px] text-ink lg:text-[15px] lg:text-white lg:[text-shadow:0_1px_8px_rgba(0,0,0,0.45)]"
                        >
                            {link.label}
                            <span
                                aria-hidden="true"
                                className="absolute -bottom-0.5 inset-x-1 h-0.5 origin-left scale-x-0 bg-amber transition-transform duration-300 group-hover:scale-x-100"
                            />
                        </SiteLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

Navbar.propTypes = {
    className: PropTypes.string,
};
