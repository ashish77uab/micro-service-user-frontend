import React from 'react'

const UserIcn = ({ className, onClick }) => {
    return (
        <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}
            onClick={onClick}>
            <g clipPath="url(#clip0_385_12)">
                <path d="M12 14.1922C13.5469 14.1922 14.9766 13.7563 16.1203 13.0156C17.0062 12.4484 18.1594 12.5422 18.9375 13.25C21.0984 15.2094 22.3266 17.9891 22.3219 20.9094V22.1609C22.3219 23.4547 21.2719 24.5 19.9781 24.5H4.02187C2.72812 24.5 1.67812 23.4547 1.67812 22.1609V20.9094C1.66875 17.9938 2.89687 15.2094 5.05781 13.2547C5.83594 12.5469 6.99375 12.4531 7.875 13.0203C9.02344 13.7563 10.4484 14.1922 12 14.1922Z" fill="#B6B6B6" />
                <path d="M12 12.1063C15.205 12.1063 17.8031 9.5081 17.8031 6.30313C17.8031 3.09815 15.205 0.5 12 0.5C8.79502 0.5 6.19688 3.09815 6.19688 6.30313C6.19688 9.5081 8.79502 12.1063 12 12.1063Z" fill="#B6B6B6" />
            </g>
            <defs>
                <clipPath id="clip0_385_12">
                    <rect width="24" height="24" fill="white" transform="translate(0 0.5)" />
                </clipPath>
            </defs>
        </svg>

    )
}

export default UserIcn