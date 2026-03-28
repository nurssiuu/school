import { Container } from "@/shared/ui/Container";
import { Section } from "@/shared/ui/Section";
import { CheckCircle2 } from "lucide-react";

export function About() {
    const benefits = [
        "Native-speaking certified instructors",
        "Small group sizes for maximum speaking time",
        "Flexible schedules tailored to your lifestyle",
        "Interactive learning platform accessible 24/7"
    ];

    return (
        <Section id="about" className="bg-white">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative order-2 lg:order-1">
                        <div className="relative aspect-4/3 overflow-hidden rounded-2xl shadow-2xl">
                            {/* Image placeholder */}
                            <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                                <span className="text-gray-500 font-medium">Campus Image / Students Learning</span>
                            </div>
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary-500 rounded-3xl -z-10"></div>
                    </div>

                    <div className="order-1 lg:order-2">
                        <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-6">
                            More than just a school. <br />
                            <span className="text-primary-600">A community of learners.</span>
                        </h2>
                        <p className="text-lg text-text-muted mb-6 leading-relaxed">
                            Founded with the belief that language connects us all, LinguaSchool has been
                            providing world-class language education for over a decade. We combine traditional
                            teaching excellence with modern, interactive technology.
                        </p>
                        <p className="text-lg text-text-muted mb-8 leading-relaxed">
                            Whether you are learning for business, travel, or personal growth, our immersive
                            methodology ensures you start speaking from day one.
                        </p>

                        <ul className="space-y-4">
                            {benefits.map((benefit, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-6 h-6 text-primary-500 shrink-0" />
                                    <span className="text-text-main font-medium">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Container>
        </Section>
    );
}
