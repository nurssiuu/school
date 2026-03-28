import { Container } from "@/shared/ui/Container";
import { Section } from "@/shared/ui/Section";
import { Laptop, Clock, Users, ShieldCheck, Zap, Heart } from "lucide-react";

const FEATURES = [
    {
        icon: Laptop,
        title: "Proprietary Learning Platform",
        description: "Access our custom-built interactive platform with speech recognition and progress tracking."
    },
    {
        icon: Clock,
        title: "24/7 Learning Resources",
        description: "Study at your own pace with a massive library of video lessons, quizzes, and podcasts."
    },
    {
        icon: ShieldCheck,
        title: "Official Exam Centers",
        description: "We are an authorized testing center for TOEFL, IELTS, DELE, and DELF exams."
    },
    {
        icon: Zap,
        title: "Fast-Track Methodology",
        description: "Our neuroscience-based approach helps you retain vocabulary 3x faster than traditional methods."
    },
    {
        icon: Heart,
        title: "Cultural Immersive Events",
        description: "Join our weekly movie nights, cooking workshops, and conversation clubs to live the language."
    },
    {
        icon: Users,
        title: "1-on-1 Mentorship",
        description: "Get personalized feedback and a custom study plan from your dedicated language mentor."
    }
];

export function ProductDetails() {
    return (
        <Section id="features" className="bg-white">
            <Container>
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2 space-y-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 leading-tight">
                            Everything you need to <br />
                            <span className="text-primary-600">master a new language.</span>
                        </h2>
                        <p className="text-lg text-text-muted leading-relaxed">
                            Our comprehensive ecosystem goes beyond simple classroom teaching.
                            We provide the tools, the technology, and the community to ensure
                            you never lose motivation.
                        </p>

                        <div className="space-y-6">
                            {[
                                "Modern interactive classrooms",
                                "Mobile app for on-the-go practice",
                                "Lifetime access to course materials"
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                                        <Zap className="w-3.5 h-3.5" />
                                    </div>
                                    <span className="font-semibold text-secondary-900">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {FEATURES.map((feature, idx) => (
                            <div
                                key={idx}
                                className="p-6 rounded-2xl bg-secondary-50 border border-secondary-100 hover:border-primary-500/30 transition-all hover:shadow-md"
                            >
                                <feature.icon className="w-8 h-8 text-primary-600 mb-4" />
                                <h3 className="font-bold text-secondary-900 mb-2">{feature.title}</h3>
                                <p className="text-sm text-text-muted leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </Section>
    );
}
