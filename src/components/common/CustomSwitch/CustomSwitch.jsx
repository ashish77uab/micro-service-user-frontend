import React from 'react';

const CustomSwitch = ({ value, customOnClick, className, ToggleCircle, ariaLabel, ariaLabelLeft }) => {
    // const [isOn, setIsOn] = useState(value || false);

    return (
        <button
            onClick={() => {
                customOnClick();
                // setIsOn(!isOn)
            }}
            type="button"
            aria-label={value ? 'Turn off' : 'Turn on'}
            className={` ${className}
    relative w-[3.125rem] h-[1.4375rem] flex items-center rounded-full cursor-pointer 
    transition-all duration-500 ease-in-out shadow-switch-shadow

    before:content-[""] before:absolute before:w-full before:h-full before:rounded-full before:inset-0
    after:content-[""] after:absolute after:w-[calc(100%_-_2px)] after:h-[calc(100%_-_2px)] after:rounded-full after:inset-[1px]
    ${value ? 'before:bg-gradient-to-bl before:transition-all before:duration-500 before:ease-in-out before:from-primaryDark-1000 before:to-primaryLight-1000 after:bg-gradient-to-bl after:from-primary after:to-primaryDark-1000 border-primary'
                    : 'before:bg-gradient-to-bl before:from-blackCoral-1000 before:to-manatee-1000 after:bg-gradient-to-bl after:from-americanBlue-1000 after:to-yankeesBlue-1000 border border-solid border-primary'
                }
  `}
        >
            {/* Toggle Knob */}
            <span
                className={`${ToggleCircle}
      w-[1.1875rem] h-[1.1875rem] rounded-full absolute z-10 
      shadow-lg transition-all duration-500 ease-in-out transform scale-100
      hover:scale-105 active:scale-95      
      before:content-[""] before:absolute before:w-full before:h-full before:rounded-full before:inset-0 
      before:bg-gradient-to-bl before:from-gray-200 before:to-gray-100
      after:content-[""] after:absolute after:w-[calc(100%_-_2px)] after:h-[calc(100%_-_2px)] 
      after:rounded-full after:inset-[1px] after:bg-gradient-to-bl after:from-gray-100 after:to-gray-200      
      ${value ? `translate-x-[29px]  ${ariaLabel}` : `${ariaLabelLeft} translate-x-[2px] `}`} />
        </button>
    );
};

export default CustomSwitch;
