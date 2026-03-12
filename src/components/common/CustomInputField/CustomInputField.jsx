

import React, { forwardRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { DatePicker, Input, Textarea } from '@heroui/react';
import EyeShowIcon from '../../../assets/icons/components/EyeShowIcon';
import EyeHideIcon from '../../../assets/icons/components/EyeHide';
import CustomTooltip from '../CustomTooltip/CustomTooltip';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { parseDate } from '@internationalized/date';
import { X } from 'lucide-react';
import { cleanedPhoneCode } from '../../../constants/utility';
import { DIALED_COUNTRY_CODE } from '../../../constants';

const CustomInputField = forwardRef(({
  inputType,
  type = 'text',
  label,
  id,
  name,
  value,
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
  onChange,
  onValueChange,
  onClear,
  onBlur,
  className,
  classLabelTitle,
  classStartContent,
  classEndContent,
  classFormControl,
  classBase,
  classMainWrapper,
  classInputWrapper,
  classInnerWrapper,
  classInputField,
  classPasswordBtn,
  classPasswordIcon,
  classHelperText,
  classErrorText,
  inputWrapperClass,
  inputPlaceholder,
  tooltip,
  fieldLink,
  fieldLinkRedirection,
  inputClass,
  dropdownClass,
  buttonClass,
  containerClass,
  searchClass,
  setFieldTouched,
  setFieldValue,
  clearInputValue,
  minDate,
  maxDate,
  onKeyDown,
  countryCode = 'in',

}, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const requireString = '*';
  const requiredField =
    isRequired && placeholder ? `${placeholder} ${requireString}` : placeholder;
  const wrapWithTooltip = (element) =>
    tooltip ? (
      <CustomTooltip content={placeholder}>{element}</CustomTooltip>
    ) : (
      element
    );
  const dateChange = (e, name) => {
    const date = new Date(Date.UTC(e.year, e.month - 1, e.day));

    const formattedDate = date.toISOString();
    onChange(name, formattedDate);
  };
  switch (inputType) {
    case 'textField': {
      const inputEl = (
        <Input
          ref={ref}
          id={id}
          type={type}
          name={name}
          value={value}
          isDisabled={isDisabled}
          isInvalid={isInvalid}
          isRequired={isRequired}
          onKeyDown={onKeyDown}
          isReadOnly={isReadOnly}
          placeholder={requiredField}
          defaultValue={defaultValue}
          onChange={onChange}
          onBlur={onBlur}
          onValueChange={onValueChange}
          onClear={onClear}
          className={`group overflow-hidden duration-300 transition-all ease-in-out ${className}`}
          classNames={{
            base: `${classBase}`,
            mainWrapper: `${classMainWrapper}`,
            inputWrapper: [
              `h-[unset] rounded-xl overflow-hidden min-h-[unset]  px-0 duration-300 transition-all ease-in-out ${classInputWrapper}`,
              `group-data-[focus-visible=true]:ring-0 group-data-[focus-visible=true]:ring-offset-0`,
              `group-data-[readonly=true]:opacity-50 group-data-[readonly=true]:cursor-not-allowed`,
            ],
            innerWrapper: [
              ` bg-input border border-border overflow-hidden rounded-4xl shadow-intpuShadow flex items-center gap-2.5 relative duration-300 transition-all ease-in-out ${classInnerWrapper}`,
              `hover:border-primary`,
              `group-data-[focus=true]:bg-input group-data-[focus=true]:border-primary`,
              `group-data-[focus-visible=true]:bg-input group-data-[focus-visible=true]:border-primary`,
              `group-data-[focus-within=true]:bg-input group-data-[focus-within=true]:border-primary`,
              `group-data-[disabled=true]:opacity-50 group-data-[disabled=true]:grayscale`,
              `group-data-[invalid=true]:bg-input group-data-[invalid=true]:border-danger-1000 group-data-[invalid=true]:hover:border-danger-1000  ${inputWrapperClass}`,
            ],
            input: [
              `px-3.75  py-2 min-h-[2.875rem] rounded-4xl w-full text-foreground text-base font-light duration-300 transition-all ease-in-out focus-visible:outline-0 !caret-foreground  border-border focus:bg-input focus:border-ring autofill:bg-input autofill:text-foreground ${classInputField}`,
              `placeholder:text-InputPlaceholder text-sm font-light ${inputPlaceholder}`,
            ],
          }}
          startContent={
            startContent
              ? React.cloneElement(startContent, {
                className: `${classStartContent || 'w-5 h-5'
                  } fill-black cursor-pointer group-hover:fill-black`,
              })
              : undefined
          }
          // endContent={
          //   endContent
          //     ? React.cloneElement(endContent, {
          //       className: `${classEndContent || 'w-5 h-5'
          //         } fill-black cursor-pointer group-hover:fill-black`,
          //     })
          //     : undefined
          // }
          endContent={
            clearInputValue && value ? (
              <X
                className={`w-5 h-5 mr-4 text-gray-500 cursor-pointer hover:text-black ${classEndContent}`}
                onClick={() => {
                  if (onClear) onClear();
                  if (onChange) {
                    onChange({ target: { value: "" } });
                  }
                }}
              />
            ) : endContent
              ? React.cloneElement(endContent, {
                className: `${classEndContent || "w-5 h-5"} fill-black cursor-pointer group-hover:fill-black`,
              })
              : undefined
          }
        />
      );

      return (
        <div className={`block mb-3 relative ${classFormControl}`}>
          {label && (
            <label
              htmlFor={id}
              className={`text-TextColor text-sm font-normal block mb-1 ${classLabelTitle}`}
            >
              {label}
              {isRequired && (
                <span className='!text-danger-1000 ml-1.5'>
                  {requireString}
                </span>
              )}
            </label>
          )}
          {wrapWithTooltip(inputEl)}

          {helperText && (
            <span
              className={`text-lavenderGray-1000 text-xs font-normal block mt-1 ${classHelperText}`}
            >
              {helperText}
            </span>
          )}

          {errorText && (
            <span
              className={`text-manatee-1000 text-base font-normal block mt-1 text-red-500 ${classErrorText}`}
            >
              {errorText}
            </span>
          )}
        </div>
      );
    }



    case 'textArea': {
      const inputEl = (
        <Textarea
          ref={ref}
          id={id}
          type={type}
          name={name}
          value={value}
          isDisabled={isDisabled}
          isInvalid={isInvalid}
          isRequired={isRequired}
          isReadOnly={isReadOnly}
          placeholder={requiredField}
          defaultValue={defaultValue}
          onChange={onChange}
          onBlur={onBlur}
          onValueChange={onValueChange}
          onClear={onClear}
          className={`group overflow-hidden duration-300 transition-all ease-in-out ${className}`}
          classNames={{
            base: `${classBase}`,
            mainWrapper: `${classMainWrapper}`,
            inputWrapper: [
              `h-[unset] rounded-lg overflow-hidden min-h-[unset]  px-0 duration-300 transition-all ease-in-out ${classInputWrapper}`,
              `group-data-[focus-visible=true]:ring-0 group-data-[focus-visible=true]:ring-offset-0`,
              `group-data-[readonly=true]:opacity-50 group-data-[readonly=true]:cursor-not-allowed`,
            ],
            innerWrapper: [
              ` bg-input border border-border overflow-hidden rounded-xl shadow-intpuShadow flex items-center gap-2.5 relative duration-300 transition-all ease-in-out ${classInnerWrapper}`,
              `hover:border-primary`,
              `group-data-[focus=true]:bg-input group-data-[focus=true]:border-primary`,
              `group-data-[focus-visible=true]:bg-input group-data-[focus-visible=true]:border-primary`,
              `group-data-[focus-within=true]:bg-input group-data-[focus-within=true]:border-primary`,
              `group-data-[disabled=true]:opacity-50 group-data-[disabled=true]:grayscale`,
              `group-data-[invalid=true]:bg-input group-data-[invalid=true]:border-danger-1000 group-data-[invalid=true]:hover:border-danger-1000  ${inputWrapperClass}`,
            ],
            input: [
              `px-3.75  py-2 min-h-[2.875rem] rounded-lg w-full text-foreground text-base font-light duration-300 transition-all ease-in-out focus-visible:outline-0 !caret-foreground  border-border focus:bg-input focus:border-ring autofill:bg-input autofill:text-foreground ${classInputField}`,
              `placeholder:text-InputPlaceholder text-sm font-light ${inputPlaceholder}`,
            ],
          }}
          startContent={
            startContent
              ? React.cloneElement(startContent, {
                className: `${classStartContent || 'w-5 h-5'
                  } fill-black cursor-pointer group-hover:fill-black`,
              })
              : undefined
          }
          // endContent={
          //   endContent
          //     ? React.cloneElement(endContent, {
          //       className: `${classEndContent || 'w-5 h-5'
          //         } fill-black cursor-pointer group-hover:fill-black`,
          //     })
          //     : undefined
          // }
          endContent={
            clearInputValue && value ? (
              <X
                className={`w-5 h-5 mr-4 text-gray-500 cursor-pointer hover:text-black ${classEndContent}`}
                onClick={() => {
                  if (onClear) onClear();
                  if (onChange) {
                    onChange({ target: { value: "" } });
                  }
                }}
              />
            ) : endContent
              ? React.cloneElement(endContent, {
                className: `${classEndContent || "w-5 h-5"} fill-black cursor-pointer group-hover:fill-black`,
              })
              : undefined
          }
        />
      );

      return (
        <div className={`block mb-3 relative ${classFormControl}`}>
          {label && (
            <label
              htmlFor={id}
              className={`text-TextColor text-sm font-normal block mb-1 ${classLabelTitle}`}
            >
              {label}
              {isRequired && (
                <span className='!text-danger-1000 ml-1.5'>
                  {requireString}
                </span>
              )}
            </label>
          )}
          {wrapWithTooltip(inputEl)}

          {helperText && (
            <span
              className={`text-lavenderGray-1000 text-xs font-normal block mt-1 ${classHelperText}`}
            >
              {helperText}
            </span>
          )}

          {errorText && (
            <span
              className={`text-manatee-1000 text-base font-normal block mt-1 text-red-500 ${classErrorText}`}
            >
              {errorText}
            </span>
          )}
        </div>
      );
    }
    case 'passwordField': {
      const inputEl = (
        <Input
          id={id}
          type={showPassword ? 'text' : 'password'}
          name={name}
          value={value}
          isDisabled={isDisabled}
          isInvalid={isInvalid}
          isRequired={isRequired}
          isReadOnly={isReadOnly}
          placeholder={requiredField}
          defaultValue={defaultValue}
          onBlur={onBlur}
          onChange={onChange}
          onValueChange={onValueChange}
          onClear={onClear}
          className={`group  overflow-hidden rounded-4xl duration-300 transition-all ease-in-out ${className} `}
          classNames={{
            base: `${classBase} group`,
            mainWrapper: `${classMainWrapper}`,
            inputWrapper: [
              `relative overflow-hidden group h-[unset] min-h-[unset]  px-0   duration-300 transition-all ease-in-out ${classInputWrapper}`,
              `group-data-[focus-visible=true]:ring-0 group-data-[focus-visible=true]:ring-offset-0`,
              `group-data-[readonly=true]:opacity-50 group-data-[readonly=true]:pointer-events-none`,
            ],
            innerWrapper: [
              ` bg-input border border-border  overflow-hidden rounded-4xl shadow-intpuShadow flex items-center gap-2.5 relative duration-300 transition-all ease-in-out ${classInnerWrapper}`,
              `hover:border-primary`,
              `group-data-[focus=true]:bg-InputBg group-data-[focus=true]:border-InputBorder`,
              `group-data-[focus-visible=true]:bg-InputBg group-data-[focus-visible=true]:border-InputBorder`,
              `group-data-[focus-within=true]:bg-InputBg group-data-[focus-within=true]:border-InputBorder`,
              `group-data-[disabled=true]:opacity-50 group-data-[disabled=true]:grayscale`,
              `group-data-[invalid=true]:bg-danger-1000/20 group-data-[invalid=true]:border-danger-1000 group-data-[invalid=true]:hover:border-danger-1000  ${inputWrapperClass}`,
            ],
            input: [
              `  px-3.75 py-2  min-h-[2.875rem] rounded-4xl w-full text-foreground text-base font-light duration-300 transition-all ease-in-out focus-visible:outline-0 !caret-foreground bg-input border-border  focus:border-secondary autofill:bg-input autofill:text-foreground ${classInputField}`,
              `placeholder:text-muted-foreground text-sm font-light ${inputPlaceholder}`,
            ],
          }}
          startContent={
            startContent
              ? React.cloneElement(startContent, {
                className: `${classStartContent || 'w-5 h-5'
                  } fill-black cursor-pointer group-hover:fill-black`,
              })
              : undefined
          }
          endContent={
            <button
              type='button'
              onClick={() => setShowPassword(!showPassword)}
              className={`${classPasswordBtn} absolute top-1/2 -translate-y-1/2 right-4`}
            >
              {showPassword ? (
                <EyeShowIcon
                  className={`w-5 h-5 text-xl fill-foreground cursor-pointer group-hover:fill-foreground group-focus:fill-foreground ${classPasswordIcon}`}
                />
              ) : (
                <EyeHideIcon
                  className={`w-5 h-5 text-xl fill-foreground cursor-pointer group-hover:fill-foreground group-focus:fill-foreground ${classPasswordIcon}`}
                />
              )}
            </button>
          }
        />
      );

      return (
        <div className={`block mb-3  relative ${classFormControl}`}>
          {label && (
            <label
              htmlFor={id}
              className={`text-TextColor text-sm font-normal block mb-1 ${classLabelTitle}`}
            >
              {label}
              {isRequired && (
                <span className='!text-danger-1000 ml-1.5'>
                  {requireString}
                </span>
              )}
            </label>
          )}

          {wrapWithTooltip(inputEl)}

          {helperText && (
            <span
              className={`text-lavenderGray-1000 text-xs font-normal block mt-1 ${classHelperText}`}
            >
              {helperText}
            </span>
          )}

          {errorText && (
            <span
              className={`text-manatee-1000 text-base font-normal block mt-1 ${classErrorText}`}
            >
              {errorText}
            </span>
          )}

          {fieldLink && (
            <NavLink
              to={fieldLinkRedirection}
              className='text-xs font-medium text-foreground underline cursor-pointer text-end ml-auto block my-1'
            >
              {fieldLink}
            </NavLink>
          )}
        </div>
      );
    }

    // UPDATED DATE FIELD - WHITE THEME
    case 'dateField': {
      const parsedValue = value ? parseDate(value.split('T')[0]) : null;
      return (
        <div className='relative mb-3'>
          {label && (
            <label
              htmlFor={id}
              className={`text-black text-sm font-normal block mb-1 ${classLabelTitle}`}
            >
              {label}
              {isRequired && (
                <span className='!text-danger-1000 ml-1.5'>
                  {requireString}
                </span>
              )}
            </label>
          )}

          <DatePicker
            id={name}
            name={name}
            granularity='day'
            value={parsedValue}
            minDate={minDate}
            maxDate={maxDate}
            onChange={(val) => dateChange(val, name)}
            classNames={{
              base: `${classBase} !text-black group`,
              mainWrapper: `${classMainWrapper}`,
              inputWrapper: [
                `relative !text-black overflow-hidden hover:border-primary group h-[unset] min-h-[unset] bg-white px-0 border border-gray-300 rounded-[40px] duration-300 transition-all ease-in-out ${classInputWrapper}`,
                `group-data-[focus-visible=true]:ring-0 group-data-[focus-visible=true]:ring-offset-0`,
                `group-data-[readonly=true]:opacity-50 group-data-[readonly=true]:pointer-events-none`,
              ],
              innerWrapper: [
                `bg-white !text-black overflow-hidden min-h-[2.875rem] px-3 rounded-[20px] shadow-intpuShadow flex items-center gap-2.5 relative duration-300 transition-all ease-in-out ${classInnerWrapper}`,
                `hover:border-primary`,
                `group-data-[focus=true]:bg-white group-data-[focus=true]:border-primary`,
                `group-data-[focus-visible=true]:bg-white group-data-[focus-visible=true]:border-primary`,
                `group-data-[focus-within=true]:bg-white group-data-[focus-within=true]:border-primary`,
                `group-data-[disabled=true]:opacity-50 group-data-[disabled=true]:grayscale`,
                `group-data-[invalid=true]:bg-danger-1000/20 group-data-[invalid=true]:border-danger-1000 group-data-[invalid=true]:hover:border-danger-1000 ${inputWrapperClass}`,
              ],
              input: [
                `flex justify-start items-center rounded-[20px] w-full !text-black text-base font-normal duration-300 transition-all ease-in-out focus-visible:outline-0 !caret-black bg-white border-gray-300 focus:bg-white focus:border-primary autofill:bg-white autofill:text-black ${classInputField}`,
                `placeholder:text-gray-500 text-base font-normal ${inputPlaceholder}`,
              ],
              timeInput: ['!text-black'],
              timeInputLabel: ['!text-black'],
              calendar: ['!text-black !cursor-pointer'],
              calendarContent: [
                'bg-white text-black border border-gray-300',
                '[&_*]:hover:cursor-pointer',
              ],
            }}
          />

          {errorText && (
            <span
              className={`text-manatee-1000 text-base font-normal block mt-1 ${classErrorText}`}
            >
              {errorText}
            </span>
          )}
        </div>
      );
    }

    case 'timeField': {
      const inputEl = (
        <Input
          id={id}
          type='time'
          name={name}
          value={value}
          isDisabled={isDisabled}
          isInvalid={isInvalid}
          isRequired={isRequired}
          isReadOnly={isReadOnly}
          placeholder={placeholder}
          defaultValue={defaultValue}
          onChange={onChange}
          onValueChange={onValueChange}
          onClear={onClear}
          className={`group duration-300 transition-all ease-in-out ${className} `}
          classNames={{
            base: `${classBase}`,
            mainWrapper: `${classMainWrapper}`,
            inputWrapper: [
              `h-[unset] min-h-[unset] bg-Gunmetal px-0 duration-300 transition-all ease-in-out ${classInputWrapper}`,
              `group-data-[focus-visible=true]:ring-0 group-data-[focus-visible=true]:ring-offset-0`,
              `group-data-[readonly=true]:opacity-50 group-data-[readonly=true]:pointer-events-none`,
            ],
            innerWrapper: [
              ` bg-cyanDark-1000 overflow-hidden rounded-[5px] shadow-intpuShadow flex items-center gap-2.5 relative duration-300 transition-all ease-in-out ${classInnerWrapper}`,
              `hover:border-primary`,
              `group-data-[focus=true]:bg-Gunmetal group-data-[focus=true]:border-primary`,
              `group-data-[focus-visible=true]:bg-cyanDark-1000 group-data-[focus-visible=true]:border-primary`,
              `group-data-[focus-within=true]:bg-cyanDark-1000 group-data-[focus-within=true]:border-primary`,
              `group-data-[disabled=true]:opacity-50 group-data-[disabled=true]:grayscale`,
              `group-data-[invalid=true]:bg-danger-1000/20 group-data-[invalid=true]:border-danger-1000 group-data-[invalid=true]:hover:border-danger-1000  ${inputWrapperClass}`,
            ],
            input: [
              `px-3.75 py-2 min-h-[2.875rem] rounded-4xl w-full !text-black text-base font-light duration-300 transition-all ease-in-out focus-visible:outline-0 !caret-black bg-white border-InputBorder focus:bg-white focus:border-InputBorder autofill:bg-white autofill:!text-black ${classInputField}`,
              `placeholder:text-InputPlaceholder text-sm font-light ${inputPlaceholder}`,
            ],
          }}
          startContent={
            startContent
              ? React.cloneElement(startContent, {
                className: `${classStartContent || 'w-5 h-5'
                  } fill-white-1000 cursor-pointer group-hover:fill-white-1000`,
              })
              : undefined
          }
          endContent={
            endContent
              ? React.cloneElement(endContent, {
                className: `${classEndContent || 'w-5 h-5'
                  } fill-white-1000 cursor-pointer group-hover:fill-white-1000`,
              })
              : undefined
          }
        />
      );

      return (
        <div className={`block mb-3 relative ${classFormControl}`}>
          {label && (
            <label
              htmlFor={id}
              className={`text-white-1000 text-sm font-normal block mb-1 ${classLabelTitle}`}
            >
              {label}
              {isRequired && (
                <span className='!text-danger-1000 ml-1.5'>
                  {requireString}
                </span>
              )}
            </label>
          )}

          {wrapWithTooltip(inputEl)}

          {helperText && (
            <span
              className={`text-lavenderGray-1000 text-xs font-normal block mt-1 ${classHelperText}`}
            >
              {helperText}
            </span>
          )}
          {errorText && (
            <span
              className={`text-manatee-1000 text-base font-normal block mt-1 ${classErrorText}`}
            >
              {errorText}
            </span>
          )}
        </div>
      );
    }

    case 'phone':
      return (
        <div className={`w-full mb-3 relative ${classFormControl}`}>
          {label && (
            <label
              htmlFor={id}
              className={`text-foreground text-sm font-normal block mb-1 ${classLabelTitle}`}
            >
              {label}
              {isRequired && (
                <span className='!text-danger-1000 ml-1.5'>
                  {requireString}
                </span>
              )}
            </label>
          )}

          <PhoneInput
            name={name}
            enableSearch
            placeholder={placeholder}
            value={value}
            enableLongNumbers
            className='custom-phone-input min-h-10 rounded-[20px]'
            inputClass={`${inputClass} !w-full !min-h-11.5 focus:!border-secondary !border-border !text-foreground !bg-input focus:!bg-input !rounded-[20px]`}
            dropdownClass={`${dropdownClass} !bg-input !z-100 !text-black border border-border!rounded-lg`}
            buttonClass={`${buttonClass} !border-border -ml-[1px] focus:!border-secondary !bg-input focus:!bg-white !rounded-l-[20px] !text-black`}
            containerClass={`${containerClass} !bg-white !border-border hover:!bg-white !rounded-[20px]`}
            searchClass={`${searchClass} border-border !bg-input !text-foreground !placeholder-gray-500`}
            country={DIALED_COUNTRY_CODE?.[cleanedPhoneCode(countryCode)]}
            onBlur={() => {
              setFieldTouched(name, true);
              setFieldTouched('phoneCode', true);
            }}
            onChange={(phone, countryData) => {
              const dialCode = `+${countryData.dialCode || ''}`;
              setFieldValue(name, phone);
              setFieldValue('phoneCode', dialCode);
            }}
          />

          {errorText && (
            <span
              className={`text-manatee-1000 text-base font-normal block mt-1 ${classErrorText}`}
            >
              {errorText}
            </span>
          )}
        </div>
      );
    default:
      return null;
  }
})

export default CustomInputField;