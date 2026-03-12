import React from "react";
import { Checkbox, cn } from "@heroui/react";

const CustomCheckbox = ({
    type = "checkbox",
    label,
    checkboxLabel,
    children,
    id,
    name,
    value,
    defaultSelected,
    onChange,
    onValueChange,
    helperText,
    errorText,
    isSelected,
    isDisabled,
    isInvalid,
    isRequired,
    isReadOnly,
    icon,
    className,
    classIcon,
    classLabelTitle,
    classCheckboxLabel,
    classChildren,
    classFormControl,
    classBase,
    classWrapper,
    classHelperText,
    classErrorText
}) => {
    const requireString = "*";

    return (
        <div className={`w-full mb-3 relative ${classFormControl}`}>
            {label && (
                <label
                    htmlFor={id}
                    className={`text-white-1000 text-sm font-normal block mb-1 ${classLabelTitle}`}
                >
                    {label}
                    {isRequired && (
                        <span className="text-dangerMain-1000 ml-1.5">{requireString}</span>
                    )}
                </label>
            )}
            <Checkbox
                id={id}
                type={type}
                name={name}
                value={value}
                checked={value}
                isSelected={isSelected}
                isDisabled={isDisabled}
                isInvalid={isInvalid}
                isRequired={isRequired}
                isReadOnly={isReadOnly}
                defaultSelected={defaultSelected}
                onChange={(e) => onChange({ target: { id, name, checked: e.target.checked } })}
                onValueChange={onValueChange}
                className={`${className}`}
                icon={
                    icon
                        ? React.cloneElement(icon, {
                            className: `${classIcon || "w-5 h-5"
                                } fill-white-1000 cursor-pointer group-hover:fill-white-1000`,
                        })
                        : undefined
                }
                classNames={{
                    base: cn(`inline-flex items-start max-md:items-center gap-1 p-0 m-0 relative duration-300 transition-all ease-in-out ${classBase}`),
                    hiddenInput: `[--cursor-hit-x:.5rem] font-inherit text-[100%] leading-[1.15] m-0 p-0 overflow-visible box-border absolute top-0 start-[calc(var(--cursor-hit-x)*-1)] w-[calc(100%+var(--cursor-hit-x)*2)] h-full opacity-[0.0001] z-[1] cursor-pointer disabled:cursor-default`,
                    wrapper: [
                        `w-6.5 min-w-6.5 h-6.5 bg-transparent border-2 border-white-1000 rounded-md mt-px duration-300 transition-all ease-in-out before:hidden ${classWrapper}`,
                        `group-hover:border-white-1000`,
                        `group-data-[focus=true]:border-white-1000`,
                        `group-data-[focus-visible=true]:border-white-1000`,
                        `group-data-[focus-within=true]:border-white-1000`,
                        `group-data-[readonly=true]:opacity-50 group-data-[readonly=true]:pointer-events-none`,
                        `group-data-[disabled=true]:opacity-50 group-data-[disabled=true]:grayscale`,
                        `group-data-[invalid=true]:group-data-[selected=true]:bg-danger-1000 group-data-[invalid=true]:group-data-[selected=true]:border-danger-1000 group-data-[invalid=true]:border-danger-1000`,
                        `group-data-[selected=true]:bg-white-1000 group-data-[selected=true]:border-white-1000`,
                    ],
                    icon: `duration-300 transition-all ease-in-out group-data-[selected=true]:opacity-100 w-4 h-auto max-md:w-3 max-md:h-auto ${classIcon}`,
                    label: [
                        `w-full text-white-1000 text-base max-md:text-xs font-normal duration-300 transition-all ease-in-out ${classCheckboxLabel}`,
                        `group-data-[readonly=true]:opacity-50 group-data-[readonly=true]:pointer-events-none`,
                        `group-data-[disabled=true]:opacity-50  group-data-[disabled=true]:grayscale`,
                        `group-data-[invalid=true]:text-danger-1000 items-center`,
                    ],
                }}
            >
                {checkboxLabel && (
                    <span className={`${classCheckboxLabel || ""}`}>
                        {checkboxLabel}{" "}
                        {isRequired && (
                            <span className="text-dangerMain-1000">{requireString}</span>
                        )}
                    </span>
                )}
                {children && (
                    <span className={`${classChildren || ""}`}>
                        {children}{" "}
                        {isRequired && (
                            <span className="text-dangerMain-1000">{requireString}</span>
                        )}
                    </span>
                )}
            </Checkbox>
            {helperText && (
                <span
                    className={`text-silverSand-1000 text-xs font-normal block mt-1 ${classHelperText}`}
                >
                    {helperText}
                </span>
            )}
            {errorText && (
                <span
                    className={`text-dangerMain-1000 text-xs font-normal block mt-1 ${classErrorText}`}
                >
                    {errorText}
                </span>
            )}
        </div>
    );
};

export default CustomCheckbox;