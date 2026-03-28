import { Container } from "@/shared/ui/Container";

import { Star, Users, GraduationCap, Globe } from "lucide-react";

const STATS = [
    { icon: Users, label: "Студентов", value: "2,700+" },
    { icon: Star, label: "Рейтинг", value: "4.9/5" },
    { icon: GraduationCap, label: "Преподавателей", value: "10+" },
    { icon: Globe, label: "Городов", value: "50+" },
];

export function SocialProof() {
    return (
        <section className="bg-[#000819] py-16 border-y border-white/5 relative overflow-hidden">
            {/* Ambient light pulse */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-[#E6C35C] opacity-[0.02] blur-[80px] rounded-full pointer-events-none" />

            <Container className="relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {STATS.map((stat, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center group">
                            <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center text-[#E6C35C] mb-6 group-hover:scale-110 transition-transform border border-white/10">
                                <stat.icon className="w-8 h-8" />
                            </div>
                            <div className="text-4xl font-bold text-white mb-2 tracking-tight">{stat.value}</div>
                            <div className="text-[10px] font-black text-[#E6C35C] uppercase tracking-[0.3em]">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 pt-16 border-t border-white/5">
                    <p className="text-center text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mb-12">
                        Наши студенты работают в
                    </p>
                    <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-20 grayscale transition-all hover:opacity-100 hover:grayscale-0">
                        {['Google', 'Microsoft', 'Amazon', 'Meta', 'Apple'].map((name) => (
                            <span key={name} className="text-2xl font-black text-white tracking-tight">{name}</span>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
