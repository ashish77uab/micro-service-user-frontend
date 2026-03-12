import React, { lazy, useEffect, useMemo } from "react";
import AuthModals from "../AuthPages";
import { useSearchParams } from "react-router-dom";
import MatchesCard from "./MatchesCard";
const PlayerCard = lazy(() => import("./PlayerCard"));
import ChatModals from "../ChatPages";
import Banner from "./Banner";
import UpComingBanner from "../../components/common/TickerBanner/UpComingBanner";
import { useDispatch, useSelector } from "react-redux";
import { getUpComingAndLiveMatches } from "../../redux/thunk/general.thunk";

const Home = React.memo(() => {
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");
  const { upComingAndLiveMatches } = useSelector((state) => state.general);

  const upComingMatches = upComingAndLiveMatches?.upcomingMatches ?? [];


  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getUpComingAndLiveMatches());
  }, [])

  const shouldShowAuthModal = useMemo(() => type && type !== "chat", [type]);

  const shouldShowChatModal = useMemo(() => type === "chat", [type]);

  return (
    <>
      <link rel="preload" as="image" href="/assets/images/webp/streamDFSBanner.webp" />
      <link rel="preload" as="image" href="/assets/assets/images/png/player.png" />
      <link rel="preload" as="image" href="/assets/images/png/player-card-bg.png" />
      <div className="p-2 md:py-5.25 md:px-12 2xl:px-[15em] lg:px-20 w-full  max-sm:grid-cols-1 gap-4.5 max-lg:mt-0  ">
        <Banner />
        {upComingMatches?.length > 0 && <UpComingBanner matches={upComingMatches} isLive={false} />}
        <MatchesCard />
        <PlayerCard />
        {shouldShowAuthModal && <AuthModals type={type} />}
        {shouldShowChatModal && <ChatModals type={type} />}
      </div>

    </>
  );
});
Home.displayName = "Home";
export default Home;
