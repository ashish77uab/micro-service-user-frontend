// components/FooterLink.js
import React from 'react'

const FooterLink = ({ label, href = '#' }) => {
    return (
        <a
            href={href}
            className="text-sm max-sm:text-xs transition-all duration-500 hover:text-white hover:ms-1.5 cursor-pointer"
        >
            {label}
        </a>
    )
}

export default FooterLink
