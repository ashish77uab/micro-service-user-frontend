import { Filter } from "lucide-react";
import { useState } from "react";

export const CustomDropdown = ({
    options = [],              // [{ value, label }]
    value,
    onChange,
    placeholder = "Select",
    disabled = false,
    isOptionDisabled,          // optional function (option) => boolean
    className = "",
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const selectedOption = options.find(opt => opt?.value === value);
    const selectedLabel = selectedOption?.label || placeholder;

    return (
        <div className={`relative ${className}`}>
            {/* BUTTON */}
            <button
                type="button"
                disabled={disabled}
                onClick={() => !disabled && setIsOpen(prev => !prev)}
                className={`flex w-full items-center gap-2 px-4 py-2 border rounded-lg transition-colors min-w-[140px]
          ${disabled
                        ? "bg-input border-border text-gray-400 cursor-not-allowed"
                        : "bg-input border-border hover:bg-state-hover text-gray-to-white-700"
                    }`}
            >
                <Filter className="w-4 h-4" />
                <span className="text-sm font-medium">{selectedLabel}</span>
            </button>

            {/* DROPDOWN */}
            {isOpen && !disabled && (
                <>
                    {/* Outside Click Overlay */}
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    />

                    <div className="absolute right-0 mt-2 w-full bg-input border border-border rounded-lg shadow-lg z-20 max-h-80 overflow-y-auto">
                        <div className="p-2">
                            {options.map((option) => {
                                const optionDisabled =
                                    isOptionDisabled?.(option) ?? false;

                                return (
                                    <button
                                        key={option.value ?? "null-option"}
                                        type="button"
                                        disabled={optionDisabled}
                                        onClick={() => {
                                            if (!optionDisabled) {
                                                onChange(option.value);
                                                setIsOpen(false);
                                            }
                                        }}
                                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors
                      ${optionDisabled
                                                ? "text-gray-300 cursor-not-allowed bg-disabled"
                                                : value === option.value
                                                    ? "bg-muted text-gray-to-white-700 font-medium"
                                                    : "text-gray-to-white-700 hover:bg-state-hover"
                                            }`}
                                    >
                                        {option.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};