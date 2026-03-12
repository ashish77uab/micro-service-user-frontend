import React from 'react';

const EyeShowIcon = ({ className, onClick }) => {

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
            <g>
                <path d="M9.2,1.5c4.1-0.3,8.1,2.2,10.1,5.7c3,5.2-3.6,11.1-8.5,11.4c-4.1,0.3-8-2.2-10-5.7C-2.2,7.7,4.3,1.8,9.2,1.5z M9.2,2.9C6.5,3.1,3.9,5.1,2.3,7.3c-1.7,2.5-0.9,4.5,0.9,6.5c4.1,4.6,9.8,4.3,13.8-0.4c2.3-2.7,2-4.8-0.3-7.3C14.8,4,12.2,2.6,9.2,2.9L9.2,2.9z" />
                <path d="M9.5,5.9c3-0.3,5.4,2.4,4.5,5.3c-1,3.5-6,3.9-7.6,0.7C5.1,9.4,6.7,6.2,9.5,5.9L9.5,5.9z M9.6,7.3c-2.1,0.3-3,3-1.6,4.5c1.4,1.5,4.1,0.9,4.6-1.2C13.1,8.7,11.5,7.1,9.6,7.3L9.6,7.3z" />
            </g>
        </svg>
    );
};

export default EyeShowIcon;
