import React from "react";
import { Tooltip } from "@heroui/react";

const CustomTooltip = ({
    content,
    closeDelay,
    delay,
    offset,
    placement,
    showArrow,
    isOpen,
    defaultOpen,
    isDisabled,
    onOpenChange,
    shouldCloseOnInteractOutside,
    onClose,
    children,
}) => {
    return (
        <Tooltip
            content={content}
            closeDelay={closeDelay}
            delay={delay}
            offset={offset}
            placement={placement}
            showArrow={showArrow}
            isOpen={isOpen}
            defaultOpen={defaultOpen}
            isDisabled={isDisabled}
            onOpenChange={onOpenChange}
            shouldCloseOnInteractOutside={shouldCloseOnInteractOutside}
            onClose={onClose}
            classNames={{
                base: [
                    // arrow color
                    "before:bg-neutral-400 dark:before:bg-white rounded-xl",
                ],
                content: [
                    "py-2 px-4 shadow-xl",
                    "text-foreground bg-muted border border-border  rounded-xl",
                ],
            }}
            motionProps={{
                variants: {
                    exit: {
                        opacity: 0,
                        transition: {
                            duration: 0.1,
                            ease: "easeIn",
                        },
                    },
                    enter: {
                        opacity: 1,
                        transition: {
                            duration: 0.15,
                            ease: "easeOut",
                        },
                    },
                },
            }}
        >
            {children}
        </Tooltip>
    );
};

export default CustomTooltip;