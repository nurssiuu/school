import { Container } from "@/shared/ui/Container";
import { Section } from "@/shared/ui/Section";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
    {
        name: "Elena Rodriguez",
        role: "Spanish Student",
        image: "https://i.pravatar.cc/150?u=elena",
        content: "The immersive method at LinguaSchool is incredible. I went from zero to having basic conversations in just 3 months. The native tutors are patient and professional.",
        rating: 5
    },
    {
        name: "James Chen",
        role: "Business English",
        image: "https://i.pravatar.cc/150?u=james",
        content: "Needed to improve my English for work. The flexible schedule and small group classes allowed me to study without pressure while getting enough speaking practice.",
        rating: 5
    },
    {
        name: "Sarah Müller",
        role: "German Student",
        image: "https://i.pravatar.cc/150?u=sarah",
        content: "Most language schools focus on grammar. Here, I actually learn how people speak in real life. Highly recommend for anyone looking for practical fluency.",
        rating: 5
    }
];

export function Testimonials() {
    return (
        <Section id="testimonials" className="bg-secondary-50">
            <Container>
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
                        Hear from our students
                    </h2>
                    <p className="text-lg text-text-muted">
                        Join thousands of successful learners who have achieved their language goals with our proven methodology.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {REVIEWS.map((review, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-secondary-100 relative">
                            <Quote className="absolute top-6 right-8 w-8 h-8 text-primary-100" />
                            <div className="flex gap-1 mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-primary-500 text-primary-500" />
                                ))}
                            </div>
                            <p className="text-text-main mb-8 italic">"{review.content}"</p>
                            <div className="flex items-center gap-4">
                                <img
                                    src={review.image}
                                    alt={review.name}
                                    className="w-12 h-12 rounded-full border-2 border-primary-500"
                                />
                                <div>
                                    <div className="font-bold text-secondary-900">{review.name}</div>
                                    <div className="text-xs font-medium text-text-muted">{review.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
