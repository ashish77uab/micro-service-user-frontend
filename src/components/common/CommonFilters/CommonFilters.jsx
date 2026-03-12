import React from "react";
import { X } from "lucide-react";
import CustomButton from "../CustomButton/CustomButton";
import { CustomDropdown } from "../CustomFilterFields/CustomDropDown";

const CommonFilters = ({
    filters = [],       // [{ key, label, options, disabled, isOptionDisabled }]
    values = {},        // { purpose: "", year: null, month: null }
    onChange,           // (key, value) => void
    onClearAll,
}) => {

    const hasActiveFilters = filters.some((filter) => {
        const value = values[filter.key];
        return (
            value !== null &&
            value !== undefined &&
            value !== "" &&
            value !== "all"
        );
    });

    const getDisplayLabel = (filter) => {
        const selectedOption = filter.options?.find(
            (opt) => opt.value === values[filter.key]
        );
        return selectedOption?.label;
    };

    const handleChange = (key, value) => {
        if (onChange) {
            onChange(key, value);
        }
    };

    return (
        <div className="mb-6">
            <div className="flex flex-col gap-4 mb-4">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
                        {filters.map((filter) => (
                            <div
                                key={filter.key}
                                className="flex flex-col gap-1 flex-1 sm:flex-initial sm:min-w-[150px]"
                            >
                                <label className="text-xs text-gray-to-white-500 px-1">
                                    {filter.label}
                                </label>

                                <CustomDropdown
                                    options={filter.options}
                                    value={values[filter.key]}
                                    onChange={(val) => handleChange(filter.key, val)}
                                    placeholder={`All ${filter.label}`}
                                    disabled={filter.disabled}
                                    isOptionDisabled={filter.isOptionDisabled}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {hasActiveFilters && (
                <div className="flex items-center  justify-between gap-2 flex-wrap">

                    <div className="flex gap-4 items-center">
                        <span className="text-xs text-gray-500">Active filters:</span>

                        {filters.map((filter) => {
                            const value = values[filter.key];

                            if (!value || value === "all") return null;

                            return (
                                <span
                                    key={filter.key}
                                    className="inline-flex items-center gap-1 px-2 py-1 bg-muted text-gray-to-white-700 rounded-md text-xs"
                                >
                                    {filter.label}: {getDisplayLabel(filter)}
                                </span>
                            );
                        })}

                    </div>

                    <div className="flex justify-start md:justify-end">
                        <CustomButton
                            onClick={onClearAll}
                            className="!flex !flex-row !items-center cursor-pointer gap-2 px-4 py-2 text-sm text-gray-to-white-600 hover:text-gray-to-white-900 border border-gray-300 rounded-lg hover:bg-state-hover transition-colors w-full sm:w-auto justify-center"
                            classChildren="flex-row items-center gap-2"
                        >
                            <X className="w-4 h-4" />
                            Clear All Filters
                        </CustomButton>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CommonFilters;