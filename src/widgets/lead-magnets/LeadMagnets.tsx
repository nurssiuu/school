import { Container } from "@/shared/ui/Container";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button/Button";
import { FileText, Download, Send } from "lucide-react";

const MAGNETS = [
    {
        title: "ЛИХЭЦЫ",
        description: "Разбираемся с раздельно-слитными глаголами. Бесплатный гайд с примерами.",
        icon: FileText,
        type: "Гайд",
    },
    {
        title: "Порядок слов",
        description: "Все, что нужно знать, чтобы научиться строить предложения в китайском.",
        icon: FileText,
        type: "Чек-лист",
    },
    {
        title: "Грамматика HSK 1-2",
        description: "Ключевые темы по грамматике с упражнениями и словарем.",
        icon: FileText,
        type: "Сборник",
    },
];

export function LeadMagnets() {
    return (
        <Section id="lead-magnets" className="bg-primary-600 text-white">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                            Полезные материалы <br /> для изучения бесплатно
                        </h2>
                        <p className="text-xl text-primary-100 mb-10 max-w-lg leading-relaxed">
                            Мы делимся знаниями. Забирайте наши чек-листы и гайды, которые упростят ваш путь в китайском языке.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Button size="lg" className="bg-white text-primary-600 hover:bg-primary-50">
                                <Send className="mr-2 w-5 h-5" />
                                Забрать в Telegram
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {MAGNETS.map((magnet, idx) => (
                            <div
                                key={idx}
                                className="bg-white/10 backdrop-blur-sm border border-white/20 p-8 rounded-3xl hover:bg-white/15 transition-colors group cursor-pointer"
                            >
                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 text-primary-600">
                                    <magnet.icon className="w-6 h-6" />
                                </div>
                                <div className="text-primary-200 text-sm font-medium mb-2 uppercase tracking-wider">
                                    {magnet.type}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{magnet.title}</h3>
                                <p className="text-primary-100 text-sm leading-relaxed mb-6 opacity-80">
                                    {magnet.description}
                                </p>
                                <div className="flex items-center text-sm font-bold group-hover:underline">
                                    Скачать
                                    <Download className="ml-2 w-4 h-4" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </Section>
    );
}
