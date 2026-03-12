import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
} from "@heroui/react";
import useIsMobile from "../../../hooks/useIsMobile";
import CustomButton from "../CustomButton/CustomButton";

const ConfirmationModal = ({
    isOpen,
    onOpenChange,
    title = "Confirm Action",
    message = "Are you sure you want to proceed?",
    confirmText = "Confirm",
    cancelText = "Cancel",
    onConfirm,
    isLoading = false,
    danger = true,
}) => {
    const handleConfirm = async () => {
        if (onConfirm) {
            await onConfirm();
        }
        onOpenChange(false);
    };



    const isMobile = useIsMobile(500);

    return (
        <Modal isOpen={isOpen}
            onOpenChange={onOpenChange}
            placement="top"
            classNames={{
                backdrop: `w-screen h-screen z-[1000] bg-[#1B1B1B]/90 backdrop-blur-none fixed inset-0 items-end !bg-black/60 backdrop-blur-sm`,
                wrapper: `z-[1000] ${isMobile ? "justify-end items-end shadow-lg" : "justify-center items-center"
                    }`,
                base: `w-full max-w-[690px] h-auto max-h-[calc(100%_-_48px)] rounded-lg overflow-auto custom-scrollbar bg-Gunmetal backdrop-blur-2xl min-md:border border-Gunmetal max-md:rounded-t-xl z-[51] relative min-md:box-border outline-none px-6.25 max-md:px-4 py-4 max-md:py-4 mx-4 !my-6 max-md:max-w-full max-md:max-h-dvh max-md:!mx-0 max-md:!my-0 max-md:!bg-gray-dark-100 max-md:before:content-[''] before:absolute before:top-2.5 before:-translate-x-1/2 before:left-1/2 max-md:before:w-[102px] max-md:before:h-[2px] before:bg-manatee-1000 bg-modal-background`,
                header: `justify-between items-start p-0 relative text-foreground`,
                body: `overflow-x-hidden h-auto p-0`,
                closeButton:'hidden'
            }}>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="text-xl font-semibold">
                            {title}
                        </ModalHeader>

                        <ModalBody className="mt-3">
                            <p className="text-md text-gray-to-white-600">{message}</p>
                        </ModalBody>

                        <ModalFooter>
                            <CustomButton
                                buttonType="primary"
                                onClick={onClose}
                            >
                                {cancelText}
                            </CustomButton>

                            <CustomButton
                                buttonType="primaryOutline"
                                onClick={handleConfirm}
                                isLoading={isLoading}
                            >
                                {confirmText}
                            </CustomButton>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
};

export default ConfirmationModal;