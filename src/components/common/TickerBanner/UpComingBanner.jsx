import React from 'react'
import moment from 'moment';

const UpComingBanner = ({ matches, isLive }) => {


    const defaultImage = '/assets/images/png/GameDefafaultImage.png';

    return (

        <div

            className="w-full h-[5rem] overflow-hidden bg-top sm:pl-8 rounded-2xl my-4 bg-no-repeat bg-cover bg-[url(/assets/images/png/BigBanner.png)] flex justify-between items-center text-white font-bold min-w-[100%]"
        >
            <div className="hidden sm:flex flex-1 gap-1 text-3xl mx-2">
                <p>{isLive ? 'LIVE' : 'UPCOMING'}</p>
                <p className="text-ticker">MATCHES</p>
            </div>
            <div className='relative flex h-[100%] w-full grow items-baseline'>
                <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 
  bg-gradient-to-r 
  from-[hsl(222,47%,11%)] 
  sm:from-[hsl(222,28.82%,19.57%)] 
  to-transparent"
                />
                <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-[hsl(222,47%,11%)] to-transparent" />


                <marquee loop={Infinity} height='100%'  >
                    <div className='flex items-center h-[5rem] gap-[10rem]'>
                        {matches.map((match) => (
                            <div className='flex justify-between items-center gap-[6rem]' key={match?.id}>
                                <div className="flex text-2xl justify-center items-center gap-4">
                                    <p>{match?.awayTeamName}</p>
                                    {/* <img className="h-[4.5rem]" src={match?.logoA ?? defaultImage} alt="" /> */}
                                    <h3 className="text-[2rem] text-ticker">VS</h3>
                                    {/* <img className="h-[4.5rem]" src={match?.logoB ?? defaultImage} alt="" /> */}
                                    <p>{match?.homeTeamName}</p>
                                </div>

                                <h5 className=" text-2xl text-ticker text-right">
                                    {isLive ? 'LIVE' : moment(match?.matchTimeUtc).format("DD MMMM, dddd hh:mm A")}
                                </h5>

                                <div className="h-[0.5rem] w-[0.8rem] bg-ticker rounded-full" />
                            </div>
                        ))}
                    </div>
                </marquee>
            </div>
        </div>

    )
}

export default UpComingBanner