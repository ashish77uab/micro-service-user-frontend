import React from 'react';

const CustomRadio = ({ options, selected, onChange, name }) => {
    return (
        <div className="flex items-center gap-[.4375rem]">
            {options.map((option) => {
                const inputId = `${name}-${option.value}`;
                const isChecked = selected === option.value;

                return (
                    <label
                        key={inputId}
                        htmlFor={inputId}
                        className="flex items-center cursor-pointer space-x-2"
                    >
                        {/* Hidden Radio Input */}
                        <input
                            id={inputId}
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={isChecked}
                            onChange={() => onChange(option.value)}
                            className="hidden peer"
                        />

                        {/* Outer Circle */}
                        <div
                            className="w-4.5 h-4.5 rounded-full border-[0.094rem] border-primary flex items-center justify-center
                         peer-checked:border-primary  peer-checked:border-[0.4rem] transition-all duration-200"
                        >
                            {/* Center Dot */}
                            <div
                                className={`w-1.5 h-1.5 rounded-full border-[2px] transition-all duration-300 
                  ${isChecked ? 'w-0 h-0 bg-eerieBlack-1000  border-eerieBlack-1000 !border-[1px]  inner-circle-checked' : 'w-0 h-0 bg-primary border-primary'}`}
                            />
                        </div>

                        {/* Label Text */}
                        <span className="text-white text-sm peer-checked:text-primaryLight-1000 transition-all duration-200">
                            {option.label}
                        </span>
                    </label>
                );
            })}
        </div>
    );
};

export default CustomRadio;
