import React, { useMemo } from "react";
import MatchView from "./MatchView"
import { useSelector } from "react-redux";
import CustomLoadingIndicator from "../../components/common/CustomLoadingIndicator/CustomLoadingIndicator";
import NoDataFound from "../../components/common/NoDataFound/NoDataFound";

const MatchesCard = React.memo(() => {
  const { leagues, leaguesStatus } = useSelector((state) => state.leagues);

  const fantasyLeagues = useMemo(
    () => leagues?.fantasyLeagues || [],
    [leagues?.fantasyLeagues]
  );

  if (leaguesStatus === "loading") {
    return (
      <div className="w-full text-TextColor md:x-p-6.5 pt-4 flex flex-col justify-center items-center gap-6 max-sm:gap-0.5 mb-9 max-sm:mb-0">
        <div className="w-full not-lcp flex justify-center items-center py-8">
          <CustomLoadingIndicator />
        </div>
      </div>
    );
  }

  if (fantasyLeagues?.length === 0) {
    return <NoDataFound />
  }

  return (
    <div className="w-full text-TextColor md:x-p-6.5 pt-4 flex flex-col justify-center items-center gap-6 max-sm:gap-0.5 mb-9 max-sm:mb-0">
      <div className="w-full not-lcp">
        <MatchView tabs={fantasyLeagues} />
      </div>
    </div>
  );
});
MatchesCard.displayName = "MatchesCard";
export default MatchesCard;
