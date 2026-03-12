import React, { useCallback, useRef } from "react";
import CustomTabsNew from "../../components/common/CustomTabsNew.jsx/CustomTabsNew";
import SportsStatsPage from "./SportsStatsPage";
import { useMatches } from "./Matches/hooks/useMatches";
import PlayerDetail from "./Matches/custom/PlayerDetail";

import SearchBar from "./Matches/custom/SearchBar";
import MatchContent from "./Matches/custom/MatchContent";
import UpComingBanner from "../../components/common/TickerBanner/UpComingBanner";
import LiveStatsBanner from "../../components/common/TickerBanner/LiveStatsBanner";

const MatchView = React.memo(({ tabs }) => {
  const searchInputRef = useRef(null)
  const {
    playerId,
    handleShowSelectPicksSections,
    handleTabSelection,
    toggleModal,
    getSelectedMarketLeagues,
    isMobile,
    isModalOpen,
    t,
    selectedId,
    searchQuery,
    handleCancelSearch,
    dispatch,
    showSelectPicksSection,
    filteredPlayers,
    status,
    liveMatches
  } = useMatches(tabs);
  const handleSearchIconClick = useCallback(() => {
    if (searchInputRef.current) {
      searchInputRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center"
      })
      setTimeout(() => {
        if (searchInputRef.current) {
          searchInputRef.current.focus();
        }
      }, 300);
    }
  }, [])
  return (
    <div className="w-full flex flex-col justify-center items-center gap-5 max-sm:gap-2.5 max-sm:p-4">
      <CustomTabsNew
        tabs={tabs}
        selected={selectedId}
        onSelectionChange={handleTabSelection}
      />
      <SportsStatsPage onSearchIconClick={handleSearchIconClick} selectedId={selectedId} />
      {liveMatches?.length > 0 && <LiveStatsBanner matches={liveMatches} isLive={true} />}
      <SearchBar
        searchQuery={searchQuery}
        isMobile={isMobile}
        isModalOpen={isModalOpen}
        toggleModal={toggleModal}
        handleCancelSearch={handleCancelSearch}
        dispatch={dispatch}
        t={t}
        handleShowSelectPicksSections={handleShowSelectPicksSections}
        searchInputRef={searchInputRef}
      />
      <MatchContent
        filteredPlayers={filteredPlayers}
        searchQuery={searchQuery}
        status={status}
        showSelectPicksSection={showSelectPicksSection}
        getSelectedMarketLeagues={getSelectedMarketLeagues}
      />
      {playerId && (
        <PlayerDetail
          playerId={playerId}
          getSelectedMarketLeagues={getSelectedMarketLeagues}
        />
      )}
    </div>
  );
});
MatchView.displayName = "MatchView";
export default MatchView;
