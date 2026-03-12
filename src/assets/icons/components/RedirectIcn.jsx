import React from 'react'

const RedirectIcn = ({ className, onClick }) => {
    return (
        <svg width="22" height="21" viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg"
            className={className}
            onClick={onClick}>
            <path d="M11.8188 2.625H18.8188V9.625L16.247 7.05312L11.872 11.4281L10.0159 9.57191L14.3908 5.19697L11.8188 2.625Z" fill="#424242" />
            <path fill-rule="evenodd" clip-rule="evenodd" d="M5.69385 4.375C5.2106 4.375 4.81885 4.76675 4.81885 5.25V15.75C4.81885 16.2332 5.2106 16.625 5.69385 16.625H16.1938C16.6771 16.625 17.0688 16.2332 17.0688 15.75V11.375H18.8188V15.75C18.8188 17.1997 17.6436 18.375 16.1938 18.375H5.69385C4.2441 18.375 3.06885 17.1997 3.06885 15.75L3.06885 5.25C3.06885 3.80025 4.2441 2.625 5.69385 2.625H10.5063V4.375H5.69385Z" fill="#424242" />
        </svg>

    )
}

export default RedirectIcn