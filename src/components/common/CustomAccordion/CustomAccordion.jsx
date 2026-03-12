import React from "react";
import { Accordion, AccordionItem } from "@heroui/react";
import CustomButton from "../CustomButton/CustomButton";
import ChevronDownIcon from "../../../assets/icons/components/ChevronDownIcon";

const CustomAccordion = ({ items = [], defaultContent = "", i18n = { language: 'en' } }) => {
    const itemClasses = {
        base: "duration-300 transition-all ease-in-out group hover:bg-customGrey-100 bg-yankeesBlue-1000 rounded-[0.625rem] shadow-spin-btn mb-2.5 text-white",
        trigger: "bg-spaceCadet-1000 rounded-[0.625rem] rounded-b-[0.625rem] px-6.5 py-3.5 flex-row gap-1 justify-between duration-300 transition-all ease-in-out text-white cursor-pointer",
        indicator: "w-6 h-6 flex justify-center items-center duration-300 transition-all ease-in-out group-data-[open=true]:rotate-180",
        title: "text-white text-base max-sm:text-sm font-semibold text-left duration-300 transition-all ease-in-out",
        content: "text-white text-base max-sm:text-sm font-normal px-6.5 py-3.5 duration-300 transition-all ease-in-out break-words",
    };

    return (
        <Accordion className="px-0" itemClasses={itemClasses}>
            {items.map((item, index) => {
                const title =
                    (item.title && item.title[i18n.language]) ||
                    item.title?.en ||
                    `Accordion ${index + 1}`;

                return (
                    <AccordionItem
                        key={item.key || index}
                        aria-label={item.ariaLabel || `Accordion ${index + 1}`}
                        title={title}
                        indicator={
                            <div className={itemClasses.indicator}>
                                <CustomButton
                                    commonClass="!min-w-7.5 !min-h-7.5 !w-7.5 !h-7.5 !rounded-full pointer-events-none"
                                    isIconOnly
                                >
                                    <ChevronDownIcon className="w-3.5 h-3.5 fill-current transition-transform duration-300" />
                                </CustomButton>
                            </div>
                        }
                    >
                        {item.content || defaultContent}
                    </AccordionItem>
                );
            })}
        </Accordion>
    );
};

export default CustomAccordion;
