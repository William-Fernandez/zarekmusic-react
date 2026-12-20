import PropTypes from "prop-types";

// Inner-page title: large Oswald heading, small label on the right
// (under it on phones), heavy rule underneath.
export default function PageHeading({ title, label }) {
    return (
        <section className="flex w-full flex-col items-start px-5 pb-6 pt-2 md:px-12 md:pb-10 md:pt-4">
            <div className="flex w-full flex-col items-start gap-2 border-b-2 border-solid border-ink pb-4 md:flex-row md:items-end md:justify-between md:gap-6">
                <h1 className="font-display text-[48px] font-semibold uppercase leading-[46px] text-ink md:text-[72px] md:leading-[68px]">
                    {title}
                </h1>
                {label && <span className="font-label text-label uppercase text-ink md:pb-1">{label}</span>}
            </div>
        </section>
    );
}

PageHeading.propTypes = {
    title: PropTypes.string.isRequired,
    label: PropTypes.string,
};
