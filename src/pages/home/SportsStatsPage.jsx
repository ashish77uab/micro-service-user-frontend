
import React, { useEffect, useMemo, useState, useCallback, memo, Suspense, lazy } from "react";
import { Search, Calendar, Check, RefreshCw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import CustomButton from "../../components/common/CustomButton/CustomButton";
import CustomInputField from "../../components/common/CustomInputField/CustomInputField";
import {
  clearSelectedGameMatches,
  setSelectedMarketId,
} from "../../redux/slices/leagues.slice";
import CustomLoadingIndicator from "../../components/common/CustomLoadingIndicator/CustomLoadingIndicator";
const HowToPlayModal = lazy(() => import("../../components/Auth/LandingPopUps/HowToPlay"))
const CFBGamesModal = lazy(() => import("../../components/Auth/LandingPopUps/CFBGamesModal"))
const TwoWayToWinModal = lazy(() => import("../../components/Auth/LandingPopUps/TwoWayToWinModal"))
const TASK_KEYS = ["createAccount", "firstDeposit", "submitLineup"];

const FilterButton = memo(({ filter, isSelected, onClick }) => {
  const handleClick = useCallback(() => {
    onClick(filter);
  }, [onClick, filter]);

  return (
    <CustomButton
      variant="outline"
      size="sm"
      onClick={handleClick}
      className={`rounded-full text-xs px-2.5 sm:px-3 py-1 h-7 sm:h-8 transition-colors whitespace-nowrap ${isSelected
        ? "bg-primary text-primary-foreground border-border"
        : "bg-filters border-filters-border text-foreground hover:bg-accent"
        }`}
    >
      {filter.name}
    </CustomButton>
  );
});
FilterButton.displayName = "FilterButton";

// ✅ Memoized TaskItem component
const TaskItem = memo(({ taskKey, completed, isLast, onHowToPlayClick, t }) => {
  return (
    <div className="relative flex items-center justify-between rounded-lg p-2 -m-2 transition-colors gap-2">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div
          className={`relative z-10 w-6 h-6 flex-shrink-0 rounded-full flex items-center justify-center transition-colors ${completed
            ? "bg-[#35C5CD] text-white"
            : "bg-card border-2 border-gray-300"
            }`}
        >
          {completed && <Check className="w-4 h-4" />}
        </div>  
        <span
          className={`text-xs sm:text-sm transition-colors ${completed ? "text-gray-500" : "text-foreground"
            }`}
        >
          {t(`tasks.${taskKey}`)}
          {taskKey === "firstDeposit" && (
            <span className="ml-1 text-primary underline cursor-pointer">
              {t("actions.Deposit")}
            </span>
          )}
        </span>
      </div>

      {isLast && (
        <CustomButton
          onClick={onHowToPlayClick}
          size="sm"
          className="bg-[#35C5CD] text-white rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs flex-shrink-0"
        >
          {t("buttonText.howToPlay")}
        </CustomButton>
      )}
    </div>
  );
});
TaskItem.displayName = "TaskItem";

const SearchSection = memo(({ showSearch, onToggle }) => {
  return (
    <div className="flex gap-2 flex-shrink-0">
      <CustomButton
        onClick={onToggle}
        className={`icons ${showSearch ? "border-cyan-500 bg-cyan-50" : "border-cyan-200"
          }`}
      >
        <Search className="w-5 h-5 text-icon-text" />
      </CustomButton>
    </div>
  );
});
SearchSection.displayName = "SearchSection";

const CalendarButton = memo(({ onClick, count }) => {
  const showBadge = useMemo(() => count > 0, [count]);

  return (
    <div className="relative">
      <CustomButton
        onClick={onClick}
        className="icons"
      >
        <Calendar className="w-5 h-5 cursor-pointer text-icon-text" />
      </CustomButton>
      {showBadge && (
        <div className="absolute -top-1 -right-1 bg-[#35C5CD] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
          {count}
        </div>
      )}
    </div>
  );
});
CalendarButton.displayName = "CalendarButton";

const SportsStatsPage = memo(({ selectedId, onSearchIconClick }) => {
  const dispatch = useDispatch();
  const [showWinModal, setShowWinModal] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [showHowToPlayModal, setShowHowToPlayModal] = useState(false);
  const [showGamesModal, setShowGamesModal] = useState(false);
  // const [showSearch, setShowSearch] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const { markets, marketsStatus, applySelectedGames, selectedGameMatches } = useSelector(
    (state) => state.leagues
  );
  const { t } = useTranslation();

  const filteredFilters = useMemo(() => {
    if (!markets?.fantasyMarkets) return [];
    if (!searchValue) return markets.fantasyMarkets;

    const lowerSearch = searchValue.toLowerCase();
    return markets.fantasyMarkets.filter((filter) =>
      filter.name.toLowerCase().includes(lowerSearch)
    );
  }, [markets?.fantasyMarkets, searchValue]);

  const taskStatus = useMemo(() => t("taskStatus", { returnObjects: true }), [t]);

  const gameMatchesCount = useMemo(() => selectedGameMatches.length, [selectedGameMatches.length]);

  // const handleSearchToggle = useCallback(() => {
  //   setShowSearch((prev) => !prev);
  //   if (showSearch) {
  //     setSearchValue("");
  //   }
  // }, [showSearch]);

  const handleHowToPlayClick = useCallback(() => {
    setShowHowToPlayModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowHowToPlayModal(false);
  }, []);

  const handleWinModalClose = useCallback(() => {
    setShowWinModal(false);
  }, []);

  const handleCloseGameModal = useCallback(() => {
    setShowGamesModal(false);
  }, []);

  const handleGamePopupClick = useCallback(() => {
    setShowGamesModal(true);
  }, []);

  const handleContinue = useCallback(() => {
    setShowHowToPlayModal(false);
    setShowWinModal(true);
  }, []);

  const handleFilterClick = useCallback(
    (filter) => {
      setSelectedFilter(filter.name);
      if (applySelectedGames && selectedGameMatches?.length) {
        dispatch(clearSelectedGameMatches());
      }
      dispatch(setSelectedMarketId(filter.id));
    },
    [applySelectedGames, selectedGameMatches, dispatch]
  );

  // const handleSearchChange = useCallback((e) => {
  //   setSearchValue(e.target.value);
  // }, []);

  const handleResetSearch = useCallback(() => {
    setSearchValue("");
  }, []);

  const handleMatches = useCallback(() => {
    setSelectedFilter(null);
  }, []);

  useEffect(() => {
    if (markets?.fantasyMarkets?.length > 0) {
      const firstMarket = markets.fantasyMarkets[0];
      setSelectedFilter(firstMarket.name);
      dispatch(setSelectedMarketId(firstMarket.id));
    }
  }, [markets?.fantasyMarkets, selectedId, dispatch]);

  const isFilterSelected = useCallback(
    (filterName) => selectedFilter === filterName,
    [selectedFilter]
  );
  const marketsLoading = useMemo(() => {
    return marketsStatus == "loading"

  }, [marketsStatus]
  )

  return (
    <div className="w-full bg-section rounded-2xl">
      <div className="mx-auto space-y-6">
        <div className="bg-card rounded-2xl p-4 shadow-sm">
          <div className="md:flex items-start gap-3 sm:gap-4">
            <div className="flex py-2 gap-3">
              <SearchSection
                // showSearch={showSearch}
                // searchValue={searchValue}
                onToggle={onSearchIconClick}
              // onChange={handleSearchChange}
              />
              <CalendarButton
                onClick={handleGamePopupClick}
                count={gameMatchesCount}
              />

            </div>
            <div className="lg:flex-1 min-w-0">


              <div className="flex !lg:w-full lg:h-full md:w-full md:h-full w-full max-h-[25em] overflow-y-auto flex-wrap gap-2 custom-scrollbar">
                {filteredFilters.length > 0 && !marketsLoading ? (
                  filteredFilters.map((filter) => (
                    <FilterButton
                      key={filter.id}
                      filter={filter}
                      isSelected={isFilterSelected(filter.name)}
                      onClick={handleFilterClick}
                    />
                  ))
                ) : marketsLoading ? (
                  <CustomLoadingIndicator classNames="!justify-start" />
                ) : (
                  <div className="flex items-center justify-between h-full gap-2 text-gray-500 text-sm">
                    <span>No data found</span>
                    <button
                      onClick={handleResetSearch}
                      className="flex cursor-pointer items-center gap-1 text-cyan-600 hover:text-cyan-700 transition-colors"
                    >
                      <RefreshCw className="h-4 w-4" />
                      <span className="hidden sm:inline">Reset</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="relative space-y-4">
            <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-gray-200"></div>

            {TASK_KEYS.map((key, index) => (
              <TaskItem
                key={key}
                taskKey={key}
                completed={taskStatus[key]}
                isLast={index === TASK_KEYS.length - 1}
                onHowToPlayClick={handleHowToPlayClick}
                t={t}
              />
            ))}
          </div>
        </div>
      </div>

      {showHowToPlayModal && (
        <Suspense fallback={null}>
          <HowToPlayModal
            isOpen={showHowToPlayModal}
            onClose={handleCloseModal}
            handleContinue={handleContinue}
          />
        </Suspense>
      )}

      {showGamesModal && (
        <Suspense fallback={null}>
          <CFBGamesModal
            handleMaptches={handleMatches}
            selectedId={selectedId}
            isOpen={showGamesModal}
            onClose={handleCloseGameModal}
          />
        </Suspense>
      )}

      {showWinModal && (
        <Suspense fallback={null}>
          <TwoWayToWinModal isOpen={showWinModal} onClose={handleWinModalClose} />
        </Suspense>
      )}
    </div>
  );
});

SportsStatsPage.displayName = "SportsStatsPage";

export default SportsStatsPage;