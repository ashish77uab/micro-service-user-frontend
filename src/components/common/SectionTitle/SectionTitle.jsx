import React from 'react'

const SectionTitle = ({ SectionTitle, className }) => {
    return (
        <h2 className={`text-2xl max-md:text-lg font-semibold ${className}`}> {SectionTitle}</h2>
    )
}

export default SectionTitle