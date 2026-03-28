import { Button } from "@/shared/ui/Button/Button";
import { Container } from "@/shared/ui/Container";
import { useConsultationModal } from "@/features/consultation-form/model/useConsultationModal";
import { Phone, Flame } from "lucide-react";

const NAV_LINKS = [
    { label: "Home", href: "#" },
    { label: "Benefits", href: "#usp" },
    { label: "Features", href: "#features" },
    { label: "Reviews", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
];

export function Header() {
    const openConsultation = useConsultationModal((state: { open: () => void }) => state.open);

    return (
        <header
            className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#010C24]/95 backdrop-blur-md"
        >
            <Container>
                <div className="flex h-16 items-center justify-between">
                    <div className="flex gap-2 items-center">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#E6C35C] to-[#C5A55C] text-[#010C24] shadow-lg shadow-yellow-500/20">
                            <Flame className="w-5 h-5 fill-current" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-bold tracking-widest text-[#E6C35C] leading-none uppercase">
                                Nur Academy
                            </span>
                            <span className="text-[10px] text-white/60 font-medium uppercase tracking-[0.2em]">
                                Personal
                            </span>
                        </div>
                    </div>

                    <nav className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-sm font-semibold text-white/80 transition-all hover:text-[#E6C35C] hover:tracking-wider"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                        <div className="hidden lg:flex items-center gap-2 text-sm text-white/70 mr-4">
                            <Phone className="w-4 h-4 text-[#E6C35C]" />
                            <span className="font-medium">+996 502 009 744</span>
                        </div>
                        <Button
                            variant="primary"
                            size="sm"
                            className="hidden sm:flex bg-gradient-to-r from-[#E6C35C] to-[#C5A55C] text-[#010C24] font-bold border-none hover:shadow-lg hover:shadow-yellow-500/20 transition-all"
                            onClick={openConsultation}
                        >
                            Консультация
                        </Button>
                    </div>
                </div>
            </Container>
        </header>
    );
}
