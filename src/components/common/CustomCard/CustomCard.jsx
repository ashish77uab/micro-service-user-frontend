import React from 'react';
import CustomButton from '../CustomButton/CustomButton';
import CustomProgressbar from '../CustomProgressbar/CustomProgressbar';
import DollerIcons from '../../../assets/icons/components/DollerIcons';
import UsersThreeIcon from '../../../assets/icons/components/UsersThreeIcon';
import WinCupsIcon from '../../../assets/icons/components/WinCupsIcon';

const CustomCard = ({
    isLive = false,
    startTime = '',
    title = '',
    subtitle = '',
    entryFee = '',
    prizePool = '',
    entryIcon,
    prizeIcon,
    progressValue = 0,
    progressLeftLabel = '',
    progressRightLabel = '',
    buttonText = 'Enter Tournament',
    onButtonClick,
    isjacportntries = false,
    IsavailableJackpotsContent = false,
    badgeText,
    isjacportwrapper = '',
}) => {
    return (
        <div className="overflow-hidden h-full rounded-b-2xl rounded-t-[0.188rem] transition-all duration-300 ease-in-out hover:-translate-y-1.5 max-sm:h-full">
            <div className="relative min-h-27.5 max-sm:min-h-25 bg-gradient-to-r from-bluishPurple-100 to-vividPurple-100">
                <div className="flex items-stretch justify-between gap-2">
                    {isLive && (
                        <span className="p-2 pr-7 text-xs text-white bg-cyanDark-1000 z-10 min-w-30 min-h-7.75 text-center flex items-center justify-center [clip-path:polygon(0_0,100%_0,85%_100%,0%_100%)]">
                            {badgeText}
                        </span>
                    )}
                    <span className="text-xs font-light py-1.75 px-3.5 ml-auto">Starts: {startTime}</span>
                </div>
                <div className="pt-3.5 pb-2.5 px-3.5 text-center">
                    <h4 className="text-2xl max-sm:text-xl text-cyanBlue-1000 rasa-font font-semibold">{title}</h4>
                    <p className="text-sm max-sm:text-xs font-medium text-white capitalize">{subtitle}</p>
                </div>
            </div>

            <div className={`h-full bg-secondaryMain px-7 py-5 max-xl:p-4 ${isjacportwrapper}`}>
                {isjacportntries ? <>
                    <div className='grid grid-cols-3 bg-black-200 rounded-[0.375rem] px-4 max-sm:px-2 py-2 mb-2 max-sm:overflow-x-auto max-sm:whitespace-nowrap max-sm:flex max-sm:flex-wrap max-sm:justify-center max-sm:gap-2.5'>
                        <div className='max-sm:flex-1'>
                            <h4 className='text-darkGray-1000 text-sm max-sm:text-xs font-bold capitalize flex items-center gap-1'><DollerIcons /> entry</h4>
                            <p className='text-base max-sm:text-xs text-white break-words'>$5</p>
                        </div>

                        <div className='max-sm:flex-1'>
                            <h4 className='text-darkGray-1000 text-sm max-sm:text-xs font-bold capitalize flex items-center gap-1'><UsersThreeIcon /> entries</h4>
                            <p className='text-base max-sm:text-xs text-white break-words'>0/100000</p>
                        </div>

                        <div className='max-sm:flex-1 min-sm:text-right'>
                            <div className='min-sm:ml-auto'>
                                <h4 className='text-darkGray-1000 text-sm max-sm:text-xs font-bold capitalize flex items-center min-sm:justify-center gap-1 min-sm:ml-auto'><span><WinCupsIcon /></span> <span>prize</span> </h4>
                                <p className='text-base max-sm:text-xs text-white break-words'>$250,000</p>
                            </div>
                        </div>
                    </div>

                    <CustomProgressbar
                        value={progressValue}
                        leftLabel={progressLeftLabel}
                        rightLabel={progressRightLabel}
                        className="w-full"
                        size="sm"
                        showValueLabel={false}
                        indicatorClass="h-1.5"
                        labelClass="text-darkGray-1000 text-xs font-bold"
                    />

                    <span className='block w-full h-[1px] bg-charcoalBlue my-6 max-sm:my-3' />
                    <div className='mb-6'>
                        <h6 className='text-xl max-sm:text-lg font-medium rasa-font mb-3.5 text-center'>Available Jackpots</h6>

                        <div className='flex flex-col gap-1.5'>
                            <div className='grid grid-cols-2 gap-2'>
                                <span className='text-white text-sm max-sm:text-xs'>12 Correct Picks</span>
                                <span className='text-primary text-sm max-sm:text-xs font-semibold text-right break-words'>$250,000</span>
                            </div>

                            <div className='grid grid-cols-2 gap-2'>
                                <span className='text-white text-sm max-sm:text-xs'>12 Correct Picks</span>
                                <span className='text-primary text-sm max-sm:text-xs font-semibold text-right break-words'>$250,000</span>
                            </div>

                            <div className='grid grid-cols-2 gap-2'>
                                <span className='text-white text-sm max-sm:text-xs'>12 Correct Picks</span>
                                <span className='text-primary text-sm max-sm:text-xs font-semibold text-right break-words'>$250,000</span>
                            </div>
                        </div>
                    </div>

                    <CustomButton
                        buttonType="primary"
                        className="!w-full mt-3.75 !text-base max-sm:!text-sm  capitalize"
                        onClick={onButtonClick}
                    >
                        {buttonText}
                    </CustomButton>
                </>
                    :
                    <>
                        <div className="grid grid-cols-2 gap-1.5 mb-3.5">
                            {/* Entry Fee */}
                            <div className="flex items-center bg-black-200 rounded-[0.375rem] px-2.5">
                                <div className="flex-1 py-2">
                                    <h6 className="text-base max-sm:text-sm font-bold text-primary rasa-font"> Entry Fee</h6>
                                    <p className="text-sm max-sm:text-xs font-medium text-white">${entryFee}</p>
                                </div>
                                <figure className="m-0 w-[2.938rem] max-md:w-9 aspect-[47/53] overflow-hidden">
                                    <img src={entryIcon} alt="Entry Icon" className="w-full h-full object-contain" />
                                </figure>
                            </div>

                            {/* Prize Pool */}
                            <div className="flex items-center bg-black-200 rounded-[0.375rem] px-2.5">
                                <div className="flex-1 py-2">
                                    <h6 className="text-base max-sm:text-sm font-bold text-primary rasa-font">Prize Pool</h6>
                                    <p className="text-sm max-sm:text-xs font-medium text-white">${prizePool}</p>
                                </div>
                                <figure className="m-0 w-[2.938rem]  max-md:w-9 aspect-[47/53] overflow-hidden">
                                    <img src={prizeIcon} alt="Prize Icon" className="w-full h-full object-contain" />
                                </figure>
                            </div>
                        </div>

                        <CustomProgressbar
                            value={progressValue}
                            leftLabel={progressLeftLabel}
                            rightLabel={progressRightLabel}
                            className="w-full"
                            size="sm"
                            showValueLabel={false}
                            indicatorClass="h-1.5"
                            labelClass="text-darkGray-1000 text-xs font-bold"
                        />
                        {IsavailableJackpotsContent ? <>

                            <span className='block w-full h-[1px] bg-charcoalBlue my-6 max-sm:my-3' />
                            <div className='mb-6'>
                                <h6 className='text-xl max-sm:text-lg font-medium rasa-font mb-3.5 text-center'>Available Jackpots</h6>

                                <div className='flex flex-col gap-1.5'>
                                    <div className='grid grid-cols-2 gap-2'>
                                        <span className='text-white text-sm max-sm:text-xs'>12 Correct Picks</span>
                                        <span className='text-primary text-sm max-sm:text-xs font-semibold text-right break-words'>$250,000</span>
                                    </div>

                                    <div className='grid grid-cols-2 gap-2'>
                                        <span className='text-white text-sm max-sm:text-xs'>12 Correct Picks</span>
                                        <span className='text-primary text-sm max-sm:text-xs font-semibold text-right break-words'>$250,000</span>
                                    </div>

                                    <div className='grid grid-cols-2 gap-2'>
                                        <span className='text-white text-sm max-sm:text-xs'>12 Correct Picks</span>
                                        <span className='text-primary text-sm max-sm:text-xs font-semibold text-right break-words'>$250,000</span>
                                    </div>
                                </div>
                            </div></> : ''
                        }
                        <CustomButton
                            buttonType="primary"
                            className="!w-full mt-3.75 !text-base  capitalize"
                            onClick={onButtonClick}
                        >
                            {buttonText}
                        </CustomButton>
                    </>
                }
                <div>

                </div>
            </div>
        </div>
    );
};

export default CustomCard;
