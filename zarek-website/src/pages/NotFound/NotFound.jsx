import { Helmet } from "react-helmet";
import Footer from "../../components/Footer/Footer.jsx";
import SiteHeader from "../../components/ui/SiteHeader.jsx";
import PageHeading from "../../components/ui/PageHeading.jsx";
import SiteLink from "../../components/ui/SiteLink.jsx";

// Shown for unknown addresses. Uses the shared header and footer so a
// mistyped link still lands somewhere that looks like the site.
export default function NotFound() {
    return (
        <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-ground font-body text-ink antialiased">
            <Helmet>
                <title>Page not found | Zarek (COL)</title>
                <meta name="robots" content="noindex" />
            </Helmet>
            <SiteHeader />
            <main className="flex w-full grow flex-col">
                <PageHeading title="Page not found" label="404" />
                <section className="flex w-full flex-col items-start gap-6 px-5 pb-20 md:px-12 md:pb-32">
                    <p className="max-w-[680px] font-body text-[20px] leading-[30px] text-ink md:text-[24px] md:leading-[34px]">
                        This page doesn&apos;t exist or has moved.
                    </p>
                    <SiteLink
                        to="/"
                        className="flex items-center justify-center bg-ink px-8 py-4 font-body text-[15px] font-medium leading-[20px] text-ground transition-colors duration-200 hover:bg-amber hover:text-ink"
                    >
                        Back to home
                    </SiteLink>
                </section>
            </main>
            <Footer />
        </div>
    );
}
