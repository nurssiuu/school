import { Container } from "@/shared/ui/Container";

import { Globe, Users, Zap, ShieldCheck } from "lucide-react";

const USPS = [
    {
        title: "Живой китайский",
        description: "Учим тому, на чем действительно говорят в Пекине и Шанхае, а не только по учебникам.",
        icon: Globe,
    },
    {
        title: "Подход к каждому",
        description: "Адаптируем программу под ваши цели: от переезда до просмотра дорам без субтитров.",
        icon: Users,
    },
    {
        title: "Объясняем просто",
        description: "Никаких сложных терминов. Иероглифика и грамматика — это легче, чем кажется.",
        icon: Zap,
    },
    {
        title: "Пробовать, ошибаться",
        description: "Создаем атмосферу, где не страшно ошибаться. Ведь именно так рождается прогресс.",
        icon: ShieldCheck,
    },
];

export function Usp() {
    return (
        <section id="usp" className="bg-[#010C24] py-24 pb-32 overflow-hidden relative">
            {/* Subtle radial glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#E6C35C] opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />

            <Container className="relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20 text-white">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#E6C35C] mb-4">
                        Преимущества
                    </h2>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Почему выбирают нас?
                    </h2>
                    <p className="text-lg text-white/50">
                        Мы создали среду, в которой изучение китайского становится увлекательным путешествием, а не скучной зубрежкой.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {USPS.map((usp, idx) => (
                        <div
                            key={idx}
                            className="bg-white/5 backdrop-blur-sm p-8 rounded-[2rem] border border-white/10 hover:border-[#E6C35C]/30 transition-all group"
                        >
                            <div className="w-14 h-14 bg-[#E6C35C] rounded-2xl flex items-center justify-center mb-8 text-[#010C24] transition-transform group-hover:scale-110">
                                <usp.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{usp.title}</h3>
                            <p className="text-white/50 text-sm leading-relaxed">{usp.description}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
