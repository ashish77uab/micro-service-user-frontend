import React from 'react';

const ChevronRightIcon = ({ className, onClick }) => {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            onClick={onClick}
        >
            <path d="M5.5,20c-0.3,0-0.5-0.1-0.7-0.3c-0.4-0.4-0.4-1,0-1.4L13.2,10L4.8,1.6c-0.4-0.4-0.4-1,0-1.4s1-0.4,1.4,0l9,9c0.4,0.4,0.4,1,0,1.4l-9,9C6,19.9,5.7,20,5.5,20z" />
        </svg>
    );
};

export default ChevronRightIcon;
