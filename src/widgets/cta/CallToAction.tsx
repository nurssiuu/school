import { Button } from "@/shared/ui/Button/Button";
import { Container } from "@/shared/ui/Container";

import { useConsultationModal } from "@/features/consultation-form/model/useConsultationModal";
import { ArrowRight } from "lucide-react";

export function CallToAction() {
    const openConsultation = useConsultationModal((state: { open: () => void }) => state.open);

    return (
        <section className="bg-[#000819] py-32 overflow-hidden relative border-t border-white/5">
            <Container className="relative z-10 text-center">
                <h2 className="text-[12px] font-black uppercase tracking-[0.5em] text-[#E6C35C] mb-6">
                    Начните сегодня
                </h2>
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 max-w-3xl mx-auto leading-tight">
                    Готовы заговорить на новом языке?
                </h2>
                <p className="text-xl text-white/50 mb-12 max-w-2xl mx-auto leading-relaxed">
                    Присоединяйтесь к 2,700+ студентам, которые уже меняют свою жизнь с Nur Academy.
                    Ваш успех начинается с первой консультации.
                </p>
                <div className="flex flex-col sm:flex-row gap-5 justify-center">
                    <Button
                        size="lg"
                        className="px-12 py-8 text-xl bg-gradient-to-r from-[#E6C35C] to-[#C5A55C] text-[#010C24] font-black border-none shadow-[0_0_40px_rgba(230,195,92,0.2)] hover:shadow-[0_0_50px_rgba(230,195,92,0.3)] active:scale-95 transition-all group"
                        onClick={openConsultation}
                    >
                        Записаться на консультацию
                        <ArrowRight className="ml-3 w-6 h-6 transition-transform group-hover:translate-x-1" />
                    </Button>
                </div>
            </Container>

            {/* Decorative glares */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E6C35C] opacity-[0.05] blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#E6C35C] opacity-[0.03] blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />
        </section>
    );
}
