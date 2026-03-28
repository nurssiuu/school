import { Container } from "@/shared/ui/Container";

import { Button } from "@/shared/ui/Button/Button";
import { useConsultationModal } from "@/features/consultation-form/model/useConsultationModal";
import { BookOpen, Users, User, ArrowRight } from "lucide-react";

const FORMATS = [
    {
        title: "Курс с нуля «ЭТО БАЗА»",
        description: "Идеальный старт для тех, кто никогда не учил китайский. За 3 месяца вы освоите базу и начнете говорить.",
        icon: BookOpen,
        features: ["Фонетика и тоны", "Базовая лексика", "Написание иероглифов"],
        price: "от 4 900 ₽ / мес",
        link: "#",
    },
    {
        title: "Групповые занятия",
        description: "Обучение в мини-группах до 6 человек. Много практики, интерактива и живого общения.",
        icon: Users,
        features: ["Мини-группы", "Постоянная практика", "Разговорный клуб"],
        price: "от 6 500 ₽ / мес",
        link: "#",
    },
    {
        title: "Индивидуально / парные",
        description: "Максимум внимания преподавателя. Программа, адаптированная под ваши цели и темп.",
        icon: User,
        features: ["Гибкий график", "Персональный трек", "Быстрый результат"],
        price: "от 12 000 ₽ / мес",
        link: "#",
    },
];

export function Formats() {
    const openConsultation = useConsultationModal((state: { open: () => void }) => state.open);

    return (
        <section id="formats" className="bg-[#000819] py-24 border-t border-white/5">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-20 text-white">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#E6C35C] mb-4">
                        Варианты обучения
                    </h2>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Выберите формат для себя
                    </h2>
                    <p className="text-lg text-white/50">
                        Мы предлагаем разные варианты занятий, чтобы вы могли найти подходящий именно вам.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-white">
                    {FORMATS.map((format, idx) => (
                        <div
                            key={idx}
                            className="bg-[#010C24] rounded-[2rem] p-10 border border-white/10 flex flex-col hover:border-[#E6C35C]/50 transition-all hover:shadow-[0_0_30px_rgba(230,195,92,0.1)] group"
                        >
                            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 text-[#E6C35C] group-hover:bg-[#E6C35C] group-hover:text-[#010C24] transition-colors">
                                <format.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 tracking-tight">{format.title}</h3>
                            <p className="text-white/50 mb-10 grow leading-relaxed">
                                {format.description}
                            </p>

                            <ul className="space-y-4 mb-10">
                                {format.features.map((feature, fIdx) => (
                                    <li key={fIdx} className="flex items-center gap-3 text-sm font-semibold">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#E6C35C]" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className="pt-10 border-t border-white/10">
                                <div className="text-[10px] text-white/40 mb-1 uppercase font-black tracking-widest">Стоимость</div>
                                <div className="text-2xl font-bold mb-8 text-[#E6C35C]">{format.price}</div>
                                <Button
                                    className="w-full h-14 bg-white/5 hover:bg-[#E6C35C] hover:text-[#010C24] text-white font-bold border border-white/10 hover:border-transparent transition-all"
                                    onClick={openConsultation}
                                >
                                    Узнать подробнее
                                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
