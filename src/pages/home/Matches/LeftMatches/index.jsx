import React, { useCallback, useEffect, useMemo, useRef } from "react";
import {
  setSearchQuery,
  incrementPage,
  setAllPlayers,
} from "../../../../redux/slices/matches.slice";
import { useDispatch, useSelector } from "react-redux";
import { RefreshCw, SearchX } from "lucide-react";
import CustomButton from "../../../../components/common/CustomButton/CustomButton";
import PlayerPickCard from "../custom/PlayerPickCard/PlayerPickCard";
import { useTranslation } from "react-i18next";
import { LastElementInView } from "../../../../hooks/LastElementInView";
import CustomLoadingIndicator from "../../../../components/common/CustomLoadingIndicator/CustomLoadingIndicator";

const EmptyState = React.memo(({ searchQuery, onClearSearch, t }) => (
  <div className="w-full h-full min-h-[420px] grid place-items-center rounded-xl bg-muted border border-border">
    <div className="text-center flex flex-col items-center gap-4 px-6">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border-2 border-secondary">
        <SearchX className="w-7 h-7 text-[#35C5CD]" aria-hidden="true" />
        <span className="sr-only">{t("noData.noplayersfound")}</span>
      </div>

      <div className="space-y-1">
        <p className="text-gray-to-white-700 font-semibold">
          {t("noData.noplayersfound")}
        </p>
        <p className="text-gray-to-white-500 text-sm">
          {searchQuery?.trim()
            ? "We couldn't find any players matching your search."
            : "Start typing a name to search the player list."}
        </p>
      </div>

      <CustomButton
        variant="outline"
        onClick={onClearSearch}
        className="border-[#35C5CD] !w-48 text-[#0F6E74] hover:bg-[#E6F7F8]"
        aria-label="Clear search and show all players"
        title="Clear search"
      >
        <RefreshCw className="h-4 w-4 text-[#35C5CD] relative top-[1px]" />
        <span className="text-gray-to-white-600">{t("noData.clearsearch")}</span>
      </CustomButton>

      <p className="text-gray-400 text-xs">
        {t("noData.TipNames")} {'"Lebron"'} {t("noData.or")} {'"James"'}.
      </p>
    </div>
  </div>
));
EmptyState.displayName = "EmptyState";

const PlayerCardWrapper = React.memo(
  ({
    player,
    index,
    totalLength,
    onLastElementInView,
    isLoading,
    getSelectedMarketLeagues,
  }) => (
    <LastElementInView
      key={player.id || `player-${index}`}
      index={index}
      length={totalLength}
      isInView={onLastElementInView}
      block={isLoading}
    >
      <PlayerPickCard
        getSelectedMarketLeagues={getSelectedMarketLeagues}
        player={player}
      />
    </LastElementInView>
  )
);
PlayerCardWrapper.displayName = "PlayerCardWrapper";

const LeftMatches = React.memo(({ filteredPlayers, searchQuery, status, showSelectPicksSection, getSelectedMarketLeagues }) => {
  const { hasMore } = useSelector((state) => state.matches);
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const isLoading = useMemo(() => status === "loading", [status]);
  const isEmpty = useMemo(
    () => !filteredPlayers.length && !isLoading,
    [filteredPlayers.length, isLoading]
  );
  const prevRef = useRef([]);
  useEffect(() => {
    const data = filteredPlayers.map((c) => ({
      playerId: c.playerId,
      marketId: c.marketId,
      fantasyPlayer: c.fantasyPlayer,
      oddDetails: c.oddDetails,
      fantasyMatch: c.fantasyMatch,
      oddLessValue: c.oddLessValue,
      id: c.id,
      homeTeamName: c.homeTeamName,
      name: c.name,
      marketName: c.marketName,
      oddMoreValue: c.oddMoreValue,
    }));

    if (JSON.stringify(prevRef.current) !== JSON.stringify(data)) {
      prevRef.current = data;
      dispatch(setAllPlayers(data));
    }
  }, [filteredPlayers, dispatch]);

  const handleLastElementInView = useCallback(
    (isVisible) => {
      if (isVisible && hasMore && status !== "loading") {
        dispatch(incrementPage());
      }
    },
    [hasMore, status, dispatch]
  );
  const handleClearSearch = useCallback(() => {
    dispatch(setSearchQuery(""));
  }, [dispatch]);

  if (isEmpty) {
    return (
      <EmptyState
        searchQuery={searchQuery}
        onClearSearch={handleClearSearch}
        t={t}
      />
    );
  }
  return (
    <div className="w-full">
      <div
        className={`
    grid w-full gap-3 sm:gap-4
    grid-cols-1
    xs:grid-cols-2
    sm:grid-cols-2
    ${!showSelectPicksSection
            ? `
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-4
        2xl:grid-cols-4
        3xl:grid-cols-5
      `
            : `
        md:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-3
        2xl:grid-cols-3
        3xl:grid-cols-4
      `
          }
  `}
      >
        {filteredPlayers.map((player, index) => (
          <PlayerCardWrapper
            key={player.id || `player-${index}`}
            player={player}
            index={index}
            totalLength={filteredPlayers.length}
            onLastElementInView={handleLastElementInView}
            isLoading={isLoading}
            getSelectedMarketLeagues={getSelectedMarketLeagues}
          />
        ))}
      </div>

      {isLoading && <CustomLoadingIndicator />}
    </div>
  );
});
LeftMatches.displayName = "LeftMatches";
export default LeftMatches;
