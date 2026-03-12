
import React from 'react'
import VerticleDivider from './VerticleDivider'

const WidgetCard = ({
    image,
    title,
    description,
    aspectRatio = '108/109',
    width = '129px',
    CardWrapper,
    showDivider = false,
}) => {
    return (
        <>
            <div className={`relative h-full flex items-center group ${CardWrapper}`}>
                <figure
                    className={`flex-shrink-0 m-0 w-[${width}] max-xl:w-20 max-2xl:w-[5.625rem] aspect-[${aspectRatio}] overflow-hidden`}
                >
                    <img
                        src={image}
                        alt="icon"
                        className=" w-full h-full object-contain transition-all duration-500 ease-in-out group-hover:scale-110"
                    />
                </figure>

                <div className="flex-1 pr-4 ">
                    <h2 className="text-xl max-md:text-lg max-xl:text-sm max-2xl:text-base text-white mb-1.5">{title}</h2>
                    <p className="text-lightGray-1000 text-base  max-xl:text-xs max-2xl:text-sm leading-tight font-normal">{description}</p>
                </div>

                {showDivider && <VerticleDivider />}
            </div>
        </>
    )
}

export default WidgetCard
