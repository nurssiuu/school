import { Container } from "@/shared/ui/Container";
import { MessageCircle, Globe, Play, Users, Mail, Phone } from "lucide-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#010C24] text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
            {/* Minimal flare */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#E6C35C]/30 to-transparent" />

            <Container className="relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    <div className="space-y-8">
                        <div className="flex gap-3 items-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6C35C] text-[#010C24] font-black text-2xl shadow-[0_0_20px_rgba(230,195,92,0.2)]">
                                N
                            </div>
                            <span className="text-2xl font-black tracking-tight uppercase">Nur Academy</span>
                        </div>
                        <p className="text-white/40 leading-relaxed font-medium">
                            Премиальное обучение иностранным языкам. Мы помогаем заговорить на китайском, корейском и английском с уверенностью.
                        </p>
                        <div className="flex gap-4">
                            {[MessageCircle, Globe, Play, Users].map((Icon, idx) => (
                                <a
                                    key={idx}
                                    href="#"
                                    className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-[#E6C35C] hover:text-[#010C24] transition-all border border-white/10 hover:border-transparent group"
                                >
                                    <Icon className="w-6 h-6 transition-transform group-hover:scale-110" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#E6C35C] mb-8">Навигация</h4>
                        <ul className="space-y-4 text-white/50 text-sm font-bold">
                            <li><a href="#formats" className="hover:text-white transition-colors">Курсы и уровни</a></li>
                            <li><a href="#about" className="hover:text-white transition-colors">О школе</a></li>
                            <li><a href="#usp" className="hover:text-white transition-colors">Почему мы</a></li>
                            <li><a href="#faq" className="hover:text-white transition-colors">Вопросы и ответы</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#E6C35C] mb-8">Документы</h4>
                        <ul className="space-y-4 text-white/50 text-sm font-bold">
                            <li><a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Публичная оферта</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Согласие на обработку</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Реквизиты</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#E6C35C] mb-8">Контакты</h4>
                        <ul className="space-y-6">
                            <li className="flex items-center gap-4 text-white/50 group">
                                <div className="p-2.5 rounded-xl bg-white/5 text-[#E6C35C] group-hover:bg-[#E6C35C] group-hover:text-[#010C24] transition-colors">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <span className="font-bold text-sm">Ronaldo@gmail.com</span>
                            </li>
                            <li className="flex items-center gap-4 text-white/50 group">
                                <div className="p-2.5 rounded-xl bg-white/5 text-[#E6C35C] group-hover:bg-[#E6C35C] group-hover:text-[#010C24] transition-colors">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <span className="font-bold text-sm">+996 (555) 123-456</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/20">
                    <p>© {currentYear} Nur Academy. Все права защищены.</p>
                    <div className="flex gap-8">
                        <span className="hover:text-[#E6C35C] transition-colors cursor-default">Сделано с любовью к языкам</span>
                        <div className="flex gap-3">
                            {/* Payment icons skeletons */}
                            <div className="h-6 w-10 bg-white/5 rounded-lg border border-white/10" />
                            <div className="h-6 w-10 bg-white/5 rounded-lg border border-white/10" />
                            <div className="h-6 w-10 bg-white/5 rounded-lg border border-white/10" />
                        </div>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
