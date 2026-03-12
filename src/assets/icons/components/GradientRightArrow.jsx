import React from 'react';

const GradientRightArrow = ({ className = '', strokeWidth, onClick, width = 10, height = 19 }) => {
    return (
        <svg
            width={width}
            height={height}
            viewBox="0 0 10 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            onClick={onClick}
        >
            <path
                d="M1.73926 1L8.97558 9.1188L1.73926 17.2376"
                stroke="url(#paint0_linear)"
                strokeWidth={strokeWidth || 2}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <defs>
                <linearGradient
                    id="paint0_linear"
                    x1="5.50348"
                    y1="-6.8119"
                    x2="-6.09393"
                    y2="-1.65729"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop stopColor="#CDD2FA" />
                    <stop offset="1" stopColor="#9196BB" />
                </linearGradient>
            </defs>
        </svg>
    );
};

export default GradientRightArrow;
