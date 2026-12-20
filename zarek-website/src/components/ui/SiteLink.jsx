import PropTypes from "prop-types";
import { Link, useLocation } from "react-router-dom";
import { useScrollToSection } from "../../hooks/useLenis.js";

export const focusRing =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber";

// Internal link that also handles home-page sections ("/#music"):
// on the home page it scrolls smoothly instead of reloading the route.
export default function SiteLink({ to, section, className = "", children, ...rest }) {
    const { pathname } = useLocation();
    const scrollToSection = useScrollToSection();

    const handleClick = (e) => {
        if (section && pathname === "/" && scrollToSection(section)) {
            e.preventDefault();
        }
        rest.onClick?.(e);
    };

    return (
        <Link to={to} className={`${focusRing} ${className}`} {...rest} onClick={handleClick}>
            {children}
        </Link>
    );
}

SiteLink.propTypes = {
    to: PropTypes.string.isRequired,
    section: PropTypes.string,
    className: PropTypes.string,
    children: PropTypes.node,
};

// External link that opens in a new tab.
export function ExternalLink({ href, className = "", children, ...rest }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${focusRing} ${className}`}
            {...rest}
        >
            {children}
            <span className="sr-only"> (opens in a new tab)</span>
        </a>
    );
}

ExternalLink.propTypes = {
    href: PropTypes.string.isRequired,
    className: PropTypes.string,
    children: PropTypes.node,
};
