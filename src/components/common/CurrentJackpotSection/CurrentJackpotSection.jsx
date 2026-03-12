import React from 'react';
import { motion as Motion } from 'framer-motion';
import CollectionFantasy1 from '../../../../public/assets/images/webp/CollectionFantasy1.webp';
import CollectionFantasy2 from '../../../../public/assets/images/webp/CollectionFantasy2.webp';
import CollectionFantasy3 from '../../../../public/assets/images/webp/CollectionFantasy3.webp';

const jackpots = [
    {
        image: CollectionFantasy1,
        completed: '12/12 Jackpots',
        amount: '$9,216.00',
        resetInfo: 'Resets at $100,000'
    },
    {
        image: CollectionFantasy2,
        completed: '8/12 Jackpots',
        amount: '$7,542.00',
        resetInfo: 'Resets at $80,000'
    },
    {
        image: CollectionFantasy3,
        completed: '8/12 Jackpots',
        amount: '$7,542.00',
        resetInfo: 'Resets at $80,000'
    },
];


const zoomInVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i) => ({
        opacity: 1,
        scale: 1,
        transition: {
            delay: i * 0.1,
            duration: 0.4,
            ease: 'easeOut',
        },
    }),
};

const CurrentJackpotSection = () => {
    return (
        <div className={`mb-10 px-8 py-12 pr-15 max-lg:p-5 rounded-xl overflow-hidden bg-current-jackpot-bg bg-cover bg-no-repeat bg-center`}>
            <div className='flex flex-wrap gap-4 justify-center'>
                <div className='min-2xl:max-w-[21.75rem] max-2xl:text-center'>
                    <h4 className='text-[2rem] font-bold text-primary rasa-font'>Current jackpots</h4>
                    <p className='rasa-font text-2xl font-light'>Take your short at our progressive jackpots worth up to <strong className='text-primary font-bold'> $100,000!</strong></p>
                </div>

                <div className='flex max-xl:flex-wrap gap-6 min-xl:flex-1 justify-end max-2xl:justify-center'>
                    {jackpots.map((jackpot, index) => (
                        <Motion.div key={index} className='flex-1 flex items-center justify-end max-2xl:justify-center gap-4 max-sm:border-t border-solid border-primary-10 max-sm:pt-4'
                            custom={index}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.1 }}
                            variants={zoomInVariants}
                        >
                            <figure className="aspect-[85/90] w-[5.313rem]">
                                <img src={jackpot.image} alt="icon" className="w-full h-full object-cover" />
                            </figure>

                            <div>
                                <p className='text-sm font-medium'>{jackpot.completed}</p>
                                <h2 className='text-[2.375rem] max-lg:text-2xl text-primary font-bold leading-tight'>{jackpot.amount}</h2>
                                <p className='text-sm font-medium text-darkGray-1000'>{jackpot.resetInfo}</p>
                            </div>
                        </Motion.div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default CurrentJackpotSection