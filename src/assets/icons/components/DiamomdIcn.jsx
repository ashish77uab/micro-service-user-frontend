import React from 'react'

const DiamomdIcn = ({ className, onClick }) => {
    return (
        <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"
            className={className}
            onClick={onClick}>
            <path d="M17.5789 9.03333L13.7263 21.8755L24 9.03333H17.5789Z" fill="currentColor" />
            <path d="M6.42108 9.03333H0L10.2737 21.8755L6.42108 9.03333Z" fill="currentColor" />
            <path d="M23.7639 7.61765L18.6491 2.50289C18.5173 2.37103 18.3384 2.29697 18.1519 2.29697H15.5475L17.5428 7.61765H23.7639Z" fill="currentColor" />
            <path d="M6.45717 7.61765L8.4524 2.29697H5.84803C5.66156 2.29697 5.48269 2.37103 5.35083 2.50289L0.236107 7.61765H6.45717Z" fill="currentColor" />
            <path d="M16.1009 9.03333H7.89909L12 22.7031L16.1009 9.03333Z" fill="currentColor" />
            <path d="M7.96912 7.61765H16.0309L14.0356 2.29697H9.96441L7.96912 7.61765Z" fill="currentColor" />
        </svg>

    )
}

export default DiamomdIcn