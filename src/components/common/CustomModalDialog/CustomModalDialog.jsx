import React, { useEffect, useRef } from "react";
import useIsMobile from "../../../hooks/useIsMobile";
import { Modal, ModalContent, ModalHeader, ModalBody } from "@heroui/react";
import CustomButton from "../CustomButton/CustomButton";
import CloseXIcon from "../../../assets/icons/components/CloseXIcon";

const CustomModalDialog = ({
    isOpen,
    onOpenChange,
    modalHeaderTitle,
    modalBodyContent,
    scrollBehavior = "inside",
    hideCloseButton = true,
    placement = "center",
    className = "",
    classModalBackdrop = "",
    classModalWrapper = "",
    classModalBase = "",
    classCloseBtn = "",
    classCloseIcon = "",
    classModalHeader = "",
    classModalHeaderTitle = "",
    classModalBody = "",
    preventCloseOnOutsideClick = false,
    classModalContentWrapper = "",
    classModalBodyWrapper = "",
    motionProps,
}) => {
    const modalRef = useRef(null);
    const isMobile = useIsMobile(500);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                preventCloseOnOutsideClick &&
                modalRef.current &&
                !modalRef.current.contains(event.target)
            ) {
                event.stopPropagation();
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, preventCloseOnOutsideClick]);

    const defaultMotionProps = {
        variants: {
            enter: {
                y: isMobile ? [50, 0, 0, 0] : [50, -30, 15, 0],
                opacity: 1,
                transition: {
                    duration: 0.6,
                    ease: "easeOut",
                },
            },
            exit: {
                y: isMobile ? 100 : "100%",
                opacity: 0.5,
                transition: {
                    duration: 0.2,
                    ease: "easeIn",
                },
            },
        },
    };

    return (
        <Modal
            isOpen={isOpen}
            onOpenChange={(open) => {
                if (!preventCloseOnOutsideClick || open) {
                    onOpenChange(open);
                }
            }}
            scrollBehavior={scrollBehavior}
            placement={isMobile ? "bottom" : placement}
            motionProps={motionProps || defaultMotionProps}
            className={`hero-modal ${className}`}
            classNames={{
                backdrop: `w-screen h-screen z-[999] bg-[#1B1B1B]/90 backdrop-blur-none fixed inset-0 items-end ${classModalBackdrop}`,
                // wrapper: `z-[1000] ${classModalWrapper} justify-center items-center max-md:justify-end max-md:items-end max-md:shadow-lg`,
                wrapper: `z-[1000] ${isMobile ? "justify-end items-end shadow-lg" : "justify-center items-center"
                    } ${classModalWrapper}`,
                base: `w-full max-w-[690px] h-auto max-h-[calc(100%_-_48px)] overflow-auto custom-scrollbar bg-Gunmetal backdrop-blur-2xl min-md:border border-Gunmetal max-md:rounded-t-xl z-[51] relative min-md:box-border outline-none px-6.25 max-md:px-4 py-4 max-md:py-4 mx-4 !my-6 max-md:max-w-full max-md:max-h-dvh max-md:!mx-0 max-md:!my-0 max-md:!bg-gray-dark-100 max-md:before:content-[''] before:absolute before:top-2.5 before:-translate-x-1/2 before:left-1/2 max-md:before:w-[102px] max-md:before:h-[2px] before:bg-manatee-1000 bg-modal-background ${classModalBase}`,
                header: `justify-between items-start p-0 relative text-foreground ${classModalHeader}`,
                body: `overflow-x-hidden h-auto p-0 ${classModalBody}`,
            }}
        >
            <ModalContent
                onInteractOutside={
                    preventCloseOnOutsideClick
                        ? (e) => e.preventDefault()
                        : undefined
                }
            >
                {() => (
                    <div className={`${classModalContentWrapper}`} ref={modalRef}>
                        {modalHeaderTitle && (
                            <ModalHeader>
                                <h5 className={`w-full text-foreground text-[40px] font-bold leading-[1.2] text-center break-all overflow-hidden max-md:text-2xl ${classModalHeaderTitle}`}>
                                    {modalHeaderTitle}
                                </h5>
                            </ModalHeader>
                        )}

                        {!hideCloseButton && (
                            <CustomButton
                                buttonType="textBtn"
                                className={`!w-fit !min-w-7 !min-h-7 !p-2 !absolute text-foreground top-2 right-2 hover:rotate-90 ${classCloseBtn}`}
                                classIcon={`!w-3 !h-3 ${classCloseIcon}`}
                                icon={<CloseXIcon />}
                                onClick={() => onOpenChange(false)}
                                isIconOnly
                            />
                        )}

                        <ModalBody className={` overflow-y-auto
    md:overflow-y-hidden ${classModalBodyWrapper}`}>{modalBodyContent}</ModalBody>
                    </div>
                )}
            </ModalContent>
        </Modal>
    );
};

export default CustomModalDialog;
