import { Header } from "@/widgets/header";
import { Hero } from "@/widgets/hero";
import { SocialProof } from "@/widgets/social-proof";
import { Usp } from "@/widgets/usp";
import { Formats } from "@/widgets/formats";
import { LeadMagnets } from "@/widgets/lead-magnets";
import { ProductDetails } from "@/widgets/product-details";
import { ConsultationModal } from "@/widgets/consultation-modal";
import { Testimonials } from "@/widgets/testimonials";
import { FAQ } from "@/widgets/faq";
import { CallToAction } from "@/widgets/cta";
import { Footer } from "@/widgets/footer";

export function HomePage() {
    return (
        <div className="min-h-screen bg-white font-sans text-text-main">
            <Header />
            <main>
                {/* Step 1 & 2: Headline & USP */}
                <Hero />
                {/* <Formats />
                <Usp />
                <LeadMagnets />
                <SocialProof />
                <ProductDetails />
                <Testimonials /> */}

                {/* Step 7: FAQ (Objection Handling) */}
                {/* <FAQ /> */}

                {/* Step 8: Final Call to Action */}
                {/* <CallToAction /> */}
                <ConsultationModal />
            </main>

            {/* Step 9: Simple & Clear Footer */}
            <Footer />
        </div>
    );
}
