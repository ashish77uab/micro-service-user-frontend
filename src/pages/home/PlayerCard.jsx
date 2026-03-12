import React from 'react'
import CustomButton from '../../components/common/CustomButton/CustomButton'
import AppStoreIcon from '../../assets/icons/components/AppStoreIcon.svg'
import GooglePlayIcon from '../../assets/icons/components/GooglePlayIcon.svg'
import { useTranslation } from 'react-i18next'

const PlayerCard = React.memo(() => {
    const { t } = useTranslation();

    return (
        <div className='w-full  flex flex-col justify-center items-center max-md:justify-end gap-9.25 mt-9.25 max-md:mt-2.5 text-TextColor relative h-[33.75rem] max-md:h-[27.75rem] max-sm:h-[500px] max-sm:w-auto max-sm:mx-4 not-lcp'>
            {/* Player Image */}
            <div className='w-full md:w-[440px] flex justify-center items-center h-[280px]  md:h-[440px] absolute top-0 md:top-auto md:bottom-0 md:right-20 rounded-4xl '>
                <img src={'/assets/images/png/player.png'} alt="player" loading="lazy" className="w-[275px] h-[275px] md:w-[425px] md:h-[425px] object-cover fade-bottom-mask" />
            </div>


            <div className='hidden md:flex w-full h-35 py-6.5  px-9.25  justify-between items-start  bg-FooterBg rounded-4xl'>
                <h3 className='text-md sm:text-xl text-gray-600 md:text-[2rem] leading-tight text-left md:text-left font-semibold'>{t("matches.improve&Experience")} <br />{t("matches.downloadOurApp")} </h3>
                <div className='flex gap-2'>
                   
                    <img src={AppStoreIcon}/>
                    <img src={GooglePlayIcon}/>
                </div>

            </div>

            <div className='min-w-[350px] sm:w-full max-sm:h-[406px] max-md:h-[320px] lg:h-[406px] md:mt-0  border-cardBorder rounded-4xl bg-primary  '>
                <div className='p-4 max-sm:pb-7.5  w-full h-full flex flex-col md:flex-row justify-end  lg:justify-between items-center bg-[url(/assets/images/png/player-card-bg.png)] bg-cover bg-center rounded-4xl '>
                    <div className="flex flex-col gap-11.5 max-sm:gap-5 max-md:gap-5 justify-center md:justify-start items-center md:items-start text-TextColor md:pl-14">
                        <div className="flex flex-col gap-1.5 max-sm:gap-0.5 justify-center md:justify-start  items-center md:items-start px-8 md:px-0">
                            <h3 className='text-[2.25rem] max-2xl:text-[2rem] leading-tight text-center sm:text-left font-semibold'>{t("matches.contactWithFantasyProps")}</h3>
                            <p className='text-base max-2xl:text-sm font-extralight text-center sm:text-left max-w-full md:max-w-[290px]' >{t("matches.joinourNetwork&NeverMiss")}
                                {t("matches.gameChangingUpdatesOrTournaments")} </p>
                        </div>
                        <CustomButton
                            className={'font-light rounded-full max-2xl:text-sm text-black  bg-white-1000  w-[40%] min-h-10.25 max-sm:min-h-9.5'}
                            classChildren={'font-light'}
                            buttonType="primaryOutline"
                        // onClick={() => handleNavigation("login")}
                        >
                            {t("buttonText.getInTouch")}
                        </CustomButton>

                    </div>

                </div>
            </div>

        </div>
    )
})
PlayerCard.displayName = "PlayerCard"
export default PlayerCard
