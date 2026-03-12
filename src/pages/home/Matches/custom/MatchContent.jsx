import React from "react";
import LeftMatches from "../../Matches/LeftMatches";
import SelectedLineup from "../../Matches/rightMatches/SelectedLineup";

const MatchContent = ({ filteredPlayers, searchQuery, status, getSelectedMarketLeagues, showSelectPicksSection }) => {
  return (

    <div
      className={`
      w-full h-[720px]
      grid
      ${showSelectPicksSection
          ? `
          grid-cols-1
          md:grid-cols-[2fr_1fr]
          xl:grid-cols-[2.3fr_1fr]
          2xl:grid-cols-[3fr_1.3fr]
        `
          : "grid-cols-1"}
      gap-2
      overflow-hidden
    `}
    >
      {/* Left Scroll */}
      <div className="2xl:pr-8 h-full w-full overflow-y-auto custom-scrollbar flex flex-col gap-2">
        <LeftMatches filteredPlayers={filteredPlayers} searchQuery={searchQuery} status={status} showSelectPicksSection={showSelectPicksSection} getSelectedMarketLeagues={getSelectedMarketLeagues} />
      </div>

      {/* Right Scroll */}
      {showSelectPicksSection && (
        <div className="h-full w-full overflow-y-auto  custom-scrollbar flex flex-col gap-1 max-sm:gap-2">
          <SelectedLineup />
        </div>
      )}
    </div>
  );
};
export default MatchContent;
