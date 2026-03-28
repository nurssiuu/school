import { create } from "zustand";

interface ConsultationModalStore {
    isOpen: boolean;
    open: () => void;
    close: () => void;
}

export const useConsultationModal = create<ConsultationModalStore>((set: (partial: Partial<ConsultationModalStore>) => void) => ({
    isOpen: false,
    open: () => set({ isOpen: true }),
    close: () => set({ isOpen: false }),
}));
