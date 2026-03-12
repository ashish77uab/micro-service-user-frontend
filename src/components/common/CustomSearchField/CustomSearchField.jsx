import React, { forwardRef } from 'react';
import CustomInputField from '../CustomInputField/CustomInputField';
import SearchIcon from '../../../assets/icons/components/Search';

const CustomSearchField = forwardRef(({ className, value, placeholder, classInputWrapper, handleSearchInputChange, searchInnerWrapper, startContent, classInputField }, ref) => {

    return (
        <div className={`search-field-wrapper  max-sm:!w-full  ${className}`}>
            <CustomInputField
                ref={ref}
                inputType="textField"
                placeholder={placeholder}
                value={value}
                startContent={startContent || <SearchIcon />}
                onChange={handleSearchInputChange}
                // className={'!h-full'}
                classMainWrapper={'!h-full'}
                classFormControl="!mb-0 !h-full"
                classStartContent="!fill-darkElectricBlue-1000 flex-shrink-0"
                classInputWrapper={`!bg-transparent  max-sm:!w-full !h-full ${classInputWrapper}`}
                classInputField={classInputField || "min-h-auto !w-auto  max-sm:!w-full !pl-2.5 !font-[200] !text-sm placeholder:!text-whiteOffset-1000 !bg-transparent !border-transparent"}
                classInnerWrapper={`max-w-[12.188rem] max-sm:!max-w-full !w-auto max-sm:!w-full backdrop-blur-2xl min-h-[2.375rem] max-md:!min-h-[2.375rem] max-sm:!min-h-[2.375rem] max-sm:!py-0.5 !rounded-xl !px-4 !gap-0 !rounded-4xl ${searchInnerWrapper}`}
            />
        </div>
    );
})

export default CustomSearchField;
