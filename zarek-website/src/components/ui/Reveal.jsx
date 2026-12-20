import PropTypes from "prop-types";
import { motion } from "framer-motion";

// Fades and lifts content in the first time it scrolls into view.
// With "reduce motion" turned on, only the fade remains (see RootLayout).
export default function Reveal({ as = "div", delay = 0, className = "", children, ...rest }) {
    const Component = motion[as] ?? motion.div;
    return (
        <Component
            className={className}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
            {...rest}
        >
            {children}
        </Component>
    );
}

Reveal.propTypes = {
    as: PropTypes.string,
    delay: PropTypes.number,
    className: PropTypes.string,
    children: PropTypes.node,
};
