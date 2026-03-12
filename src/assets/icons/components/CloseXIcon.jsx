import React from 'react';

const CloseXIcon = ({ className, onClick }) => {

    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            onClick={onClick}
            style={{ cursor: 'pointer' }}
        >
            <path d="M12.1,10l7.4-7.4c0.6-0.6,0.6-1.5,0-2.1c-0.6-0.6-1.5-0.6-2.1,0L10,7.9L2.6,0.4C2-0.1,1-0.1,0.4,0.4s-0.6,1.5,0,2.1L7.9,10l-7.4,7.4c-0.6,0.6-0.6,1.5,0,2.1c0.6,0.6,1.5,0.6,2.1,0l7.4-7.4l7.4,7.4c0.6,0.6,1.5,0.6,2.1,0c0.6-0.6,0.6-1.5,0-2.1L12.1,10z" />
        </svg>
    );
};

export default CloseXIcon;
