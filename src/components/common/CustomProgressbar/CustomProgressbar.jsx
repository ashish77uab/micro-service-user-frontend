import React from 'react';
import { Progress } from '@heroui/react';

const CustomProgressbar = ({
    value = 0,
    label = '',
    showValueLabel = true,
    size = 'sm',
    radius = 'sm',
    className = '',
    baseClass = '',
    trackClass = '',
    indicatorClass = '',
    labelClass = '',
    valueClass = '',
    leftLabel = '',
    rightLabel = '',
    lrLableWrapper = '',
}) => {
    return (
        <div className={`w-full ${className}`}>
            <Progress
                value={value}
                label={label}
                showValueLabel={showValueLabel}
                size={size}
                radius={radius}
                className=""
                classNames={{
                    base: baseClass,
                    track: `drop-shadow-md border border-primaryDark bg-primaryDark rounded-lg min-h-[6px] ${trackClass}`,
                    indicator: `bg-primary ${indicatorClass}`,
                    label: `tracking-wider font-medium text-default-600 ${labelClass}`,
                    value: ` ${valueClass}`,
                }}
            />
            {(leftLabel || rightLabel) && (
                <div className={`${lrLableWrapper} flex justify-between text-xs text-white mb-3.5 mt-1`}>
                    <span className={labelClass}>{leftLabel}</span>
                    <span className={labelClass}>{rightLabel}</span>
                </div>
            )}
        </div>
    );
};

export default CustomProgressbar;
