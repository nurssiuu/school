import { Button } from "@/shared/ui/Button/Button";
import { Container } from "@/shared/ui/Container";
import { useConsultationModal } from "@/features/consultation-form/model/useConsultationModal";

export function Hero() {
    const openConsultation = useConsultationModal((state: { open: () => void }) => state.open);

    return (
        <section className="relative overflow-hidden bg-[#010C24] pt-32 pb-40">
            {/* Background patterns and glowing orbs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#E6C35C] opacity-[0.07] blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#E6C35C] opacity-[0.05] blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />
            </div>

            <Container className="relative z-10">
                <div className="flex flex-col items-center text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-10 backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E6C35C] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E6C35C]"></span>
                        </span>
                        <span className="text-[10px] md:text-xs text-white tracking-[0.2em] font-bold uppercase">
                            Набор на новый поток открыт
                        </span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-white mb-8 max-w-4xl leading-[1.1] uppercase">
                        КИТАЙСКИЙ | КОРЕЙСКИЙ <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E6C35C] via-[#FFD700] to-[#C5A55C]">
                            ОНЛАЙН ШКОЛА
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl font-medium leading-relaxed">
                        Индивидуальный подход и обучение с нуля до уровня HSK.
                        Присоединяйтесь к сообществу из 2,700+ успешных студентов.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-5">
                        <Button
                            size="lg"
                            className="px-12 py-8 text-xl bg-gradient-to-r from-[#E6C35C] to-[#C5A55C] text-[#010C24] font-black border-none shadow-[0_0_40px_rgba(230,195,92,0.2)] hover:shadow-[0_0_50px_rgba(230,195,92,0.3)] active:scale-95 transition-all"
                            onClick={openConsultation}
                        >
                            Хочу на консультацию
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="px-12 py-8 text-xl bg-transparent border-white/20 text-white hover:bg-[#E6C35C]/10 hover:border-[#E6C35C] hover:text-[#E6C35C] transition-all font-bold"
                        >
                            Программы
                        </Button>
                    </div>

                    {/* Stats Strip */}
                    <div className="mt-20 flex flex-wrap justify-center gap-10 md:gap-20">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white mb-1">2.7k+</div>
                            <div className="text-[10px] text-[#E6C35C] font-bold uppercase tracking-widest">Студентов</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white mb-1">10+</div>
                            <div className="text-[10px] text-[#E6C35C] font-bold uppercase tracking-widest">Языков</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white mb-1">192</div>
                            <div className="text-[10px] text-[#E6C35C] font-bold uppercase tracking-widest">Публикаций</div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
