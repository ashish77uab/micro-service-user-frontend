import React from "react";
import { Button } from "@heroui/react";
import LoadingSpinner from "./LoadingSpinner";
import ChevronDownIcon from "../../../assets/icons/components/ChevronDownIcon";

const CustomButton = ({
  buttonType = "default",
  type = "button",
  children,
  label,
  icon,
  startContent,
  endContent,
  dropdownArrowBtn = false,
  disabled,
  onClick,
  buttonLarge,
  isIconOnly,
  isTransparent,
  isLoading,
  className,
  classLabel,
  classChildren,
  classStartContent,
  classEndContent,
  classIcon,
  commonClass,
  classBtnArrow,
  buttonSm,
}) => {
  const buttonStyles = {
    primary:
      "bg-primary text-charcoalGray hover:bg-transparent hover:text-primary hover:border-primary hover-filled-slide-left",

    primaryOutline:
      "hover:text-charcoalGray hover:bg-primary bg-transparent text-foreground border-primary ",

    secondary:
      "before:bg-linear-to-bl before:from-coolGrey-900 before:to-coolGrey-800 after:bg-linear-to-bl after:from-lavenderBlue-1000 after:to-coolGrey-1000  before:-z-1 after:-z-1",

    textBtn: "!min-w-[unset] !min-h-[unset] bg-transparent shadow-none p-0",

    default:
      "before:bg-linear-to-bl before:from-blackCoral-1000 before:to-manatee-1000 after:bg-linear-to-bl after:from-americanBlue-1000 after:to-yankeesBlue-1000",

    purple:
      "bg-RoyalPurple text-white hover:bg-transparent hover:text-text hover:border-RoyalPurple hover-filled-slide-left",


    secondaryColor:'bg-secondary text-white'
  };

  const commonClasses = `${commonClass} w-[unset] h-[unset] min-h-11 hover-btn-effect rounded-[0.5rem]  text-white-1000 text-base font-normal leading-[1.2] flex justify-center items-center gap-1 outline-0 overflow-hidden border border-solid border-transparent cursor-pointer relative duration-300 transition-all ease-in-out group ${buttonLarge
      ? "min-w-13.5 min-h-13.5 text-xl !px-4 max-md:min-w-11.5 max-md:min-h-11.5 max-md:text-lg"
      : "min-w-25 min-h-10 text-base max-md:min-w-9 max-md:min-h-11 max-md:text-sm"
    } ${isIconOnly ? "py-2 px-2" : "py-1 text-base min-h-11 px-2 font-normal"} ${isTransparent
      ? ""
      : "before:w-full before:h-full before:rounded-[inherit] before:block before:z-0 before:pointer-events-none before:absolute before:inset-0 after:w-[100%_-_2px] after:h-[100%_-_2px] after:rounded-[inherit] after:block after:z-0 after:pointer-events-none after:absolute after:inset-[1px]"
    } ${buttonSm ? "text-sm min-h-[2.125rem]" : ""}`;

  return (
    <Button
      className={`  ${commonClasses} ${buttonStyles[buttonType]} ${disabled
          ? "cursor-not-allowed  opacity-50 pointer-events-none"
          : "pointer-events-auto"
        } ${className} `}
      type={type}
      disabled={disabled}
      onClick={onClick}
      isLoading={isLoading}
      spinner={<LoadingSpinner />}
      startContent={
        startContent &&
        React.cloneElement(startContent, {
          className: `${classStartContent} z-2 w-5 h-5 fill-current duration-300 transition-all ease-in-out max-md:w-4 max-md:h-4 group-hover:fill-current`,
        })
      }
      endContent={
        endContent &&
        React.cloneElement(endContent, {
          className: `${classEndContent} z-2 w-5 h-5 fill-current duration-300 transition-all ease-in-out max-md:w-4 max-md:h-4 group-hover:fill-current`,
        })
      }
    >
      {icon &&
        React.cloneElement(icon, {
          className: `${classIcon} relative z-2 w-5 h-5 fill-current duration-300 transition-all ease-in-out max-md:w-4 max-md:h-4 group-hover:fill-current`,
        })}
      {label && (
        <span
          className={`${classLabel} z-2 mx-2 duration-300 transition-all ease-in-out overflow-hidden whitespace-nowrap truncate w-full`}
        >
          {label}
        </span>
      )}
      {children && (
        <span
          className={`flex flex-col items-center justify-center gap-2 ${isLoading ? "!text-[0px] hidden" : ""
            } duration-300 transition-all ease-in-out ${classChildren}`}
        >
          {children}
        </span>
      )}

      {dropdownArrowBtn && (
        <ChevronDownIcon
          className={`${classBtnArrow} z-2 w-3 h-3 fill-current me-2 duration-300 transition-all ease-in-out max-md:w-2 max-md:h-2 group-hover:fill-current`}
        />
      )}
    </Button>
  );
};

export default CustomButton;
