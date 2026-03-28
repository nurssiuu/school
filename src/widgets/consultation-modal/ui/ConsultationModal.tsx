import { Modal, ModalContent, ModalHeader, ModalTitle, ModalDescription } from "@/shared/ui/Modal/Modal";
import { ConsultationForm } from "@/features/consultation-form/ui/ConsultationForm";
import { useConsultationModal } from "@/features/consultation-form/model/useConsultationModal";

export function ConsultationModal() {
    const { isOpen, close } = useConsultationModal();

    return (
        <Modal open={isOpen} onOpenChange={(open) => !open && close()}>
            <ModalContent className="sm:max-w-[480px] border-none shadow-2xl p-8 overflow-y-auto max-h-[90vh]">
                <ModalHeader>
                    <ModalTitle className="text-3xl font-bold text-white-900 mb-2 ">
                        Бесплатная консультация
                    </ModalTitle>
                    <ModalDescription className="text-sm text-gray-500 leading-relaxed">
                        Для записи на занятия, пожалуйста, заполните форму ниже.
                        После мы свяжемся с вами, чтобы подобрать подходящий формат обучения,
                        ответить на все вопросы и при необходимости записать на{" "}
                        <strong>бесплатную консультацию или пробный урок!</strong>
                    </ModalDescription>
                </ModalHeader>
                <ConsultationForm onSuccess={close} />
            </ModalContent>
        </Modal>
    );
}
