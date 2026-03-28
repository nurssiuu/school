import { Container } from "@/shared/ui/Container";
import { Section } from "@/shared/ui/Section";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQS = [
    {
        question: "How long does it take to see results?",
        answer: "Most students start speaking basic sentences after their first month of classes. For conversational fluency, we recommend a minimum of 6 months of study."
    },
    {
        question: "Do I need previous experience?",
        answer: "No, we have classes for all levels, from complete beginners to advanced learners looking for specialized training."
    },
    {
        question: "Can I switch classes if the schedule doesn't work?",
        answer: "Yes, we offer flexible rescheduling. You can switch between morning and evening sessions with 24-hour notice."
    },
    {
        question: "Are the teachers native speakers?",
        answer: "100% of our teachers are native speakers and certified language instructors with at least 3 years of experience."
    }
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <Section id="faq" className="bg-white">
            <Container>
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
                        Common Questions
                    </h2>
                    <p className="text-lg text-text-muted">
                        We've answered the most frequent questions to help you make the best choice for your learning journey.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {FAQS.map((faq, idx) => (
                        <div
                            key={idx}
                            className="border border-secondary-100 rounded-2xl overflow-hidden transition-all shadow-sm"
                        >
                            <button
                                className="w-full text-left px-8 py-6 flex justify-between items-center hover:bg-secondary-50 transition-colors"
                                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                            >
                                <span className="font-bold text-secondary-900 pr-8">{faq.question}</span>
                                {openIndex === idx ? (
                                    <ChevronUp className="w-5 h-5 text-primary-500 shrink-0" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-primary-500 shrink-0" />
                                )}
                            </button>
                            {openIndex === idx && (
                                <div className="px-8 pb-8 text-text-main leading-relaxed">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
