import React from 'react';
import { Select, SelectItem } from '@heroui/react';
import CustomTooltip from '../CustomTooltip/CustomTooltip';

const imgPath = '/assets/images/stock-images/';

const CustomSelectField = ({
    type,
    label,
    id,
    name,
    options = [],
    helperText,
    errorText,
    startContent,
    endContent,
    placeholder,
    defaultValue,
    isDisabled,
    isInvalid,
    isRequired,
    isReadOnly,
    disabledKeys,
    multipleSelect = 'single',
    onClose,
    onOpenChange,
    onSelectionChange,
    onChange,
    renderValue,
    className,
    classLabelTitle,
    classStartContent,
    classEndContent,
    classFormControl,
    classBase,
    classMainWrapper,
    classInnerWrapper,
    classTrigger,
    classValue,
    classSelectorIcon,
    classListboxWrapper,
    classListbox,
    classPopoverBase,
    classContent = '',
    classListBoxBase,
    classHelperText,
    classErrorText,
    defaultSelectedKeys,
    selectedKeys,
    selectOptionClass,
    tooltip,
    showIconImg,
}) => {
    const requireString = '*';

    const wrapWithTooltip = (element) =>
        (tooltip && isReadOnly) || tooltip
            ? <CustomTooltip content={placeholder}>{element}</CustomTooltip>
            : element;

    const inputEl = (
        <Select
            id={id}
            type={type}
            name={name}
            isDisabled={isDisabled}
            isInvalid={isInvalid}
            isRequired={isRequired}
            isReadOnly={isReadOnly}
            placeholder={placeholder}
            defaultValue={defaultValue}
            disabledKeys={disabledKeys}
            selectionMode={multipleSelect}
            onClose={onClose}
            defaultSelectedKeys={defaultSelectedKeys}
            onOpenChange={onOpenChange}
            onSelectionChange={onSelectionChange}
            onChange={onChange}
            selectedKeys={selectedKeys}
            renderValue={
                renderValue ||
                ((items) => {
                    const selectedKey = [...items][0]?.key;
                    const selectedOption = options.find(opt => opt.code === selectedKey);
                    if (!selectedOption) return placeholder;

                    return (
                        <div className="flex items-center gap-2">
                            {showIconImg && (
                                <img
                                    src={selectedOption.currencyImageUrl || `${imgPath}Euro.svg`}
                                    alt={selectedOption.code}
                                    className="w-4 h-4 object-contain"
                                />
                            )}
                            <span>{selectedOption.label || selectedOption.name || selectedOption.code}</span>
                        </div>
                    );
                })
            }
            className={`group duration-300 relative transition-all ease-in-out ${className}`}
            classNames={{
                base: `${classBase}`,
                mainWrapper: `relative rounded-[0.625rem] shadow-btn-shadow ${classMainWrapper}`,
                trigger: [
                    `min-h-13.5 w-full justify-between cursor-pointer bg-yankeesBlue-1000 border border-primary rounded-[0.625rem] shadow-none flex items-center gap-2.5 px-4 py-2 relative duration-300 transition-all ease-in-out ${classTrigger}`,
                    `hover:border-primaryMain-1000 max-md:min-h-11.5`,
                    `group-data-[focus=true]:bg-primaryMain-1000/20 group-data-[focus=true]:border-primaryMain-1000`,
                    `group-data-[focus-visible=true]:bg-primaryMain-1000/20 group-data-[focus-visible=true]:border-primaryMain-1000`,
                    `group-data-[focus-within=true]:bg-primaryMain-1000/20 group-data-[focus-within=true]:border-primaryMain-1000`,
                    `data-[disabled=true]:opacity-50 data-[disabled=true]:grayscale`,
                    `group-data-[invalid=true]:bg-danger-1000/20 group-data-[invalid=true]:border-danger-1000 group-data-[invalid=true]:hover:border-danger-1000`,
                    `data-[open=true]:bg-primaryMain-1000/20 data-[open=true]:border-primaryMain-1000`,
                    `${isReadOnly ? 'opacity-50' : ''}`,
                ],
                innerWrapper: `overflow-hidden ${classInnerWrapper}`,
                value: `text-white text-base font-normal text-left truncate block duration-300 transition-all ease-in-out ${classValue}`,
                selectorIcon: [
                    `w-5 min-w-5 h-5 stroke-lavenderBlue-1000 end-0 group-hover:stroke-white-1000 relative duration-300 transition-all ease-in-out ${classSelectorIcon}`,
                    `data-[open=true]:-rotate-180`,
                ],
                listboxWrapper: `p-0 ${classListboxWrapper}`,
                listbox: `p-0 ${classListbox}`,
            }}
            popoverProps={{
                classNames: {
                    base: `${classPopoverBase}`,
                    content: `bg-spaceCadet-1000 border border-primary rounded-[0.625rem] p-2 ${classContent}`,
                },
            }}
            listboxProps={{
                itemClasses: {
                    base: [
                        `rounded-md text-white text-sm font-normal px-2 py-1.5 my-[1px] duration-300 transition-all ease-in-out ${classListBoxBase}`,
                        `hover:bg-linear-to-bl hover:from-primaryMain-1000/50 hover:to-primaryDark-1000/50`,
                        `data-[selected=true]:bg-linear-to-bl data-[selected=true]:from-primaryMain-1000 data-[selected=true]:to-primaryDark-1000`,
                        `data-[disabled=true]:grayscale`,
                    ],
                },
            }}
            startContent={
                startContent
                    ? React.cloneElement(startContent, {
                        className: `${classStartContent || 'w-5 h-5'} fill-white-1000 cursor-pointer group-hover:fill-white-1000`,
                    })
                    : undefined
            }
            endContent={
                endContent
                    ? React.cloneElement(endContent, {
                        className: `${classEndContent || 'w-5 h-5'} fill-white-1000 cursor-pointer group-hover:fill-white-1000`,
                    })
                    : undefined
            }
        >
            {Array.isArray(options) &&
                options.map((option) => (
                    <SelectItem
                        key={option.code}
                        value={option.code}
                        className={`hover:bg-primary hover:text-gray-dark-100 data-[selected=true]:text-gray-dark-100 data-[selected=true]:bg-primary ${selectOptionClass}`}
                    >
                        {showIconImg ? (
                            <div className="flex items-center gap-2">
                                <img
                                    src={option?.currencyImageUrl || `${imgPath}Euro.svg`}
                                    alt={option?.code}
                                    className="w-4 h-4 object-contain"
                                />
                                {option.label || option.name || option.code}
                            </div>
                        ) : (
                            <>{option.label || option.name || option.code}</>
                        )}
                    </SelectItem>
                ))}
        </Select>
    );

    return (
        <div className={`w-full mb-3 relative ${classFormControl}`}>
            {label && (
                <label htmlFor={id} className={`text-white-1000 text-sm font-normal block mb-1 ${classLabelTitle}`}>
                    {label}
                    {isRequired && <span className="!text-danger-1000 ml-1.5">{requireString}</span>}
                </label>
            )}
            {wrapWithTooltip(inputEl)}
            {helperText && (
                <span className={`text-white text-left text-xs font-normal block mt-1 ${classHelperText}`}>
                    {helperText}
                </span>
            )}
            {errorText && (
                <span className={`text-danger-500 text-red-400  text-left text-xs font-normal block mt-1 ${classErrorText}`}>
                    {errorText}
                </span>
            )}
        </div>
    );
};

export default CustomSelectField;
