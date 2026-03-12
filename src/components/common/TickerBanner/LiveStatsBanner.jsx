import React, { useEffect, useMemo, useState } from 'react'
import moment from 'moment';
import useSocket from '../../../socket/hooks/useMySocket';
import { SOCKET_EVENTS, SOCKET_URLS } from '../../../socket/config';
const { VITE_APP_SOCKET_URL } = import.meta.env;

const LiveStatsBanner = ({ matches, isLive }) => {




    const [liveMatches, setLiveMatches] = useState(matches ?? []);


    const handleData = (data) => {
        const { matchId, matchStats } = data ?? {};
        if (matchId) {
            const updatedMatches = liveMatches?.map((match) => {

                if (Number(match.matchId) === Number(matchId)) {
                    return { ...match, matchStats: matchStats }
                }
                return match;
            })
            setLiveMatches(updatedMatches)
        }
    }


    useEffect(() => {
        setLiveMatches(matches);
    }, [matches])



    const matchIds = useMemo(() => {
        if (!matches) return "";
        return [
            ...new Set(
                matches.map((p) => String(p.matchId).trim()).filter(Boolean)
            ),
        ].join(",");
    }, [matches]);




    useSocket(
        `${VITE_APP_SOCKET_URL}${SOCKET_URLS.matchStats}`,
        SOCKET_EVENTS.MATCH_STATS,
        handleData,
        { matchIds },
        true
    );


    return (
        <>

            <div

                className="w-full h-[6rem] overflow-hidden bg-top sm:pl-8 rounded-2xl my-4 bg-no-repeat bg-cover bg-[url(/assets/images/png/BigBanner.png)] flex justify-between items-center text-white font-bold min-w-[100%]"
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
                        <div className='flex items-center h-[6rem] gap-[7rem]'>
                            {liveMatches.map((match) => (

                                <div className='flex justify-between items-center gap-[6rem]' key={match?.id}>
                                    <div className='w-max flex flex-col items-center'>
                                        <div className="flex text-2xl justify-center w-full items-center gap-4">
                                            <div className='flex flex-col justify-center items-center'>
                                                <p className='text-xl'>{match.matchStats?.hometeam?.totalscore}</p>
                                                <p className='text-sm'>{match?.homeTeamName}</p>
                                            </div>

                                            <h3 className="text-[2rem] rounded-sm text-ticker">-</h3>
                                            <div className='flex flex-col justify-center items-center'>
                                                <p className='text-xl'>{match.matchStats?.awayteam?.totalscore}</p>
                                                <p className='text-sm'>{match?.awayTeamName}</p>
                                            </div>
                                        </div>
                                        <p className="text-[1rem] text-ticker">{match?.matchStats?.status}</p>
                                    </div>

                                    <h5 className=" text-2xl text-ticker text-right">
                                        {isLive ? 'LIVE' : moment(match?.matchTimeUtc).format("DD MMMM, dddd hh:mm A")}
                                    </h5>

                                </div>



                            ))}
                        </div>
                    </marquee>

                </div>
            </div>
        </>
    )
}

export default LiveStatsBanner