import React from 'react';

const ChevronDownIcon = ({ className, onClick }) => {
    return (
        // <svg
        //   width="16"
        //   height="16"
        //   viewBox="0 0 20 20"
        //   fill="none"
        //   xmlns="http://www.w3.org/2000/svg"
        //   className={className}
        //   onClick={onClick}
        // >
        //   <path
        //     d="M0,5.5C0,5.2,0.1,5,0.3,4.8c0.4-0.4,1-0.4,1.4,0l8.4,8.4l8.4-8.4c0.4-0.4,1-0.4,1.4,0c0.4,0.4,0.4,1,0,1.4l-9,9
        //     c-0.4,0.4-1,0.4-1.4,0l-9-9C0.1,6,0,5.7,0,5.5z"
        //     fill="currentColor" 
        //   />
        // </svg>

        <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"
            className={className} onClick={onClick}>
            <path d="M14.9734 8.15828L10.2959 12.6745L5.61841 8.15828" stroke="#262626" stroke-opacity="0.8" stroke-width="1.871" stroke-linecap="round" stroke-linejoin="round" />
        </svg>

    );
};

export default ChevronDownIcon;
