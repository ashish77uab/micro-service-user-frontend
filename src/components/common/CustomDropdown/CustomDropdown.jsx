

"use client"

import React, { useState, useMemo } from "react"
import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@heroui/react"
import ChevronDownIcon from "../../../assets/icons/components/ChevronDownIcon"
import { ChevronDown } from "lucide-react"

const CustomDropdown = ({
  buttonType = "default",
  type = "button",
  children,
  labels,
  label,
  icon,
  startContent,
  endContent,
  dropdownArrowBtn = true,
  disabled,
  onClick,
  buttonLarge,
  isIconOnly,
  isTransparent,
  placement = "center",
  items = [],
  disabledKeys,
  onAction,
  selectedKeys,
  onSelectionChange,
  selectionMode = "single",
  className,
  classLabel,
  classChildren,
  classStartContent,
  classEndContent,
  classIcon,
  classBtnArrow,
  classContent,
  classDropdownMenu,
  classBase,
  classList,
  classDropdownItem,
  commonClass,
  showIconImg = false,
  DropdownWrapperClass,
  selectedValue,
  isIconOnlyButton
}) => {



  const [isOpen, setIsOpen] = useState(false)
  const buttonStyles = {
    primary:
      "before:bg-linear-to-bl before:from-primaryDark-1000 before:to-primaryLight-1000 after:bg-linear-to-bl after:from-primary after:to-primaryDark-1000",
    secondary:
      "before:bg-linear-to-bl before:from-secondaryDark-1000 before:to-secondaryLight-1000 after:bg-linear-to-bl after:from-secondaryMain after:to-secondaryDark-1000",
    textBtn: "min-w-[unset] min-h-[unset] bg-transparent shadow-none p-0",
    default:
      "before:bg-linear-to-bl before:from-blackCoral-1000 before:to-manatee-1000 after:bg-linear-to-bl after:from-americanBlue-1000 after:to-yankeesBlue-1000",
  }

  const commonClasses = `${commonClass} w-[unset] h-[unset] rounded-[0.625rem] shadow-btn-shadow text-foreground font-bold leading-[1.5] flex justify-center items-center gap-1 outline-0 overflow-hidden cursor-pointer relative duration-300 transition-all ease-in-out group ${buttonLarge
      ? "min-w-13.5 min-h-13.5 text-xl !px-4 max-md:min-w-11.5 max-md:min-h-11.5 max-md:text-lg"
      : "min-w-10 min-h-10 text-base max-md:min-w-9 max-md:min-h-9 max-md:text-sm"
    } ${isIconOnly ? "py-2 px-2" : "py-2 px-2"} ${isTransparent
      ? ""
      : "before:w-full before:h-full before:rounded-[inherit] before:block before:-z-1 before:pointer-events-none before:absolute before:inset-0 after:w-[calc(100%-2px)] after:h-[calc(100%-2px)] after:rounded-[inherit] after:block after:-z-1 after:pointer-events-none after:absolute after:inset-[1px]"
    }`

  const selectedLabel = useMemo(() => {

    const selectedItem = items?.find((item) => item.key == selectedValue)

    const rawLabel = selectedItem?.label ?? label;

    return typeof rawLabel === "string"
      ? rawLabel.replace(/_/g, " ")
      : String(rawLabel)
  }, [items, label, selectedValue])


  return (
    <div className={`${DropdownWrapperClass} w-full relative`}>
      {labels && <label className={`block mb-1 text-sm font-bold text-foreground ${classLabel}`}>{labels}</label>}

      <Dropdown
        showArrow
        placement={placement}
        onOpenChange={(open) => setIsOpen(open)}
        classNames={{
          base: "before:bg-blackCoral-1000",
          content: classContent
            ? `${classContent} max-h-140 overflow-y-auto`
            : `min-w-fit bg-white border border-gray-300 rounded-lg p-1 max-h-140 overflow-y-auto shadow-lg`,
        }}
      >
        <DropdownTrigger>
          <Button
            className={`${className} ${commonClasses} ${buttonStyles[buttonType]
              } ${disabled ? "cursor-not-allowed" : ""} `}
            type={type}
            disabled={disabled}
            onClick={onClick}
            startContent={
              startContent &&
              React.cloneElement(startContent, {
                className: `${classStartContent || "w-5 h-5"} fill-current group-hover:fill-current`,
              })
            }
            endContent={
              endContent &&
              React.cloneElement(endContent, {
                className: `${classEndContent || "w-5 h-5"} fill-current group-hover:fill-current`,
              })
            }
          >
            {icon &&
              React.cloneElement(icon, {
                className: `${classIcon || "w-5 h-5"} fill-current group-hover:fill-current`,
              })}
            {!isIconOnly && label && (
              <span className={`${classLabel || ""} mx-2 capitalize`}>{selectedLabel}</span>
            )}
            {children && <span className={`${classChildren || ""} mx-2`}>{children}</span>}
            {dropdownArrowBtn && !isIconOnlyButton && (
              <ChevronDownIcon
                className={`${classBtnArrow || "w-3 h-3"
                  } transform  transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"
                  }`}
                style={{ fill: '#35C5CD' }}

              />
            )}
            {
              isIconOnlyButton && (
                <ChevronDown size={20} color={'#35C5CD'} />
              )
            }
          </Button>
        </DropdownTrigger>

        <DropdownMenu
          items={items}
          disabledKeys={disabledKeys}
          onAction={onAction}
          selectedKeys={selectedKeys}
          onSelectionChange={(value) => onSelectionChange?.(Array.from(value).join(", "))}
          selectionMode={selectionMode}
          className={classDropdownMenu}
          classNames={{
            base: `p-0 ${classBase}`,
            list: `w-full flex flex-col gap-0.5 max-h-120 overflow-y-auto ${classList}`,
          }}
        >
          {(item) =>
            showIconImg ? (
              <DropdownItem
                key={item.key}
                onClick={item.onClick}
                className={`rounded-md text-gray-to-white-700 text-sm font-normal px-3 py-2 my-[1px] duration-300 transition-all ease-in-out hover:bg-state-hover data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600 data-[disabled=true]:grayscale ${classDropdownItem}`}
              >
                <div className="flex items-center gap-1.5">
                  <img
                    src={item.iconUrl || "/placeholder.svg"}
                    alt={item.label}
                    className="w-7.5 h-7.5 object-cover rounded-full"
                  />
                  {item.label}
                </div>
              </DropdownItem>
            ) : (
              <DropdownItem
                key={item.key}
                onClick={item.onClick}
                className={`rounded-md text-gray-to-white-700 text-sm font-normal px-3 py-2 my-[1px] duration-300 transition-all ease-in-out hover:bg-state-hover data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600 data-[disabled=true]:text-gray-400 ${classDropdownItem}`}
              >
                {item.label}
              </DropdownItem>
            )
          }
        </DropdownMenu>
      </Dropdown>
    </div>
  )
}

export default CustomDropdown