import React, { useCallback, useMemo } from "react";
import CustomModalDialog from "../../../../components/common/CustomModalDialog/CustomModalDialog";
import { setPlayerId } from "../../../../redux/slices/matches.slice";
import usePlayerDetails from "../hooks/usePlayerDetails";
import PlayerNavigation from "./PlayerNavigation";
import PlayerHeader from "./PlayerHeader";
import PlayerStats from "./PlayerStats";
import { AlertCircle } from "lucide-react";
import {
  AnimatedSwiper,
  CustomSwiper,
} from "../../../../components/common/CustomSwipper/CustomSwipper";
const PlayerDetail = React.memo(({ playerId, getSelectedMarketLeagues }) => {
  const {
    isLess,
    isMore,
    handleLessClick,
    averageScore,
    handleMoreClick,
    // statsData,
    handleNextPlayer,
    fantasyMatch,
    homeTeamName,
    fantasyPlayer,
    canGoNext,
    canGoPrev,
    name,
    handlePrevPlayer,
    dispatch,
    oddDetails,
    playerDetail,
    hasPlayerData,
    oddLessValue,
    playerDetailLoading,
    // getAllPlayersIds,
    // selectedMarketId,
    statsData,
    graphData,
    yAxisValues,
    CHART_HEIGHT,
    projectionLinePosition,
    maxScore,
  } = usePlayerDetails({ playerId, getSelectedMarketLeagues });

  const getButtonClass = useCallback(
    (isActive) =>
      `min-h-10 cursor-pointer rounded-full text-sm font-normal border border-[#35C5CD] transition-colors ${isActive
        ? "bg-[#35C5CD] text-black"
        : "bg-[#F2F2F2] text-black hover:bg-gray-200"
      }`,
    []
  );


  const handleModalClose = useCallback(
    (isOpen) => {
      if (!isOpen) {
        dispatch(setPlayerId(null));
      }
    },
    [dispatch]
  );


  const isModalOpen = useMemo(() => !!playerId, [playerId]);


  const NoDataFound = () => (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] px-6">
      <div className="flex flex-col items-center max-w-md text-center">
        <div className="mb-6 p-4 rounded-full bg-card">
          <AlertCircle className="w-16 h-16 bg-card text-gray-400" />
        </div>

        <h3 className="text-2xl font-semibold text-gray-to-white-900 mb-3">
          No Match History Available
        </h3>

        <p className="text-gray-to-white-600 mb-6 leading-relaxed">
          This player hasn't played any matches yet or hasn't completed any
          matches. Please check back later once they have match statistics
          available.
        </p>

        <div className="text-sm text-gray-500">
          Statistics will be updated after the player completes their first
          match.
        </div>
      </div>
    </div>
  );


  const modalBodyContent = useMemo(() => {
    return (
      <div className="flex flex-col h-full">
        {playerDetailLoading && (
          <div className="absolute inset-0 bg-card flex items-center justify-center z-30">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-transparent border-[#35C5CD]"></div>
          </div>
        )}
        <PlayerNavigation
          name={name}
          canGoNext={canGoNext}
          canGoPrev={canGoPrev}
          handleNextPlayer={handleNextPlayer}
          handlePrevPlayer={handlePrevPlayer}
        />

        <PlayerHeader
          oddDetails={oddDetails}
          fantasyMatch={fantasyMatch}
          fantasyPlayer={fantasyPlayer}
          getButtonClass={getButtonClass}
          handleLessClick={handleLessClick}
          handleMoreClick={handleMoreClick}
          homeTeamName={homeTeamName}
          isLess={isLess}
          isMore={isMore}
          name={name}
        />

        {/* Player Stats */}
        {!hasPlayerData ? (
          <NoDataFound />
        ) : (
          <PlayerStats
            maxScore={maxScore}
            projectionLinePosition={projectionLinePosition}
            yAxisValues={yAxisValues}
            CHART_HEIGHT={CHART_HEIGHT}
            graphData={graphData}
            statsData={statsData}
            oddLessValue={oddLessValue}
            oddDetails={oddDetails}
            averageScore={averageScore}
            playerDetail={playerDetail}
          />
        )}
        {/* <PlayerStats averageScore={averageScore} playerDetail={playerDetail}  /> */}
      </div>
    );
  }, [
    name,
    canGoNext,
    canGoPrev,
    handleNextPlayer,
    handlePrevPlayer,
    oddDetails,
    fantasyMatch,
    fantasyPlayer,
    getButtonClass,
    handleLessClick,
    handleMoreClick,
    homeTeamName,
    isLess,
    isMore,
    averageScore,
    playerDetail,
  ]);

  return (
    <CustomModalDialog
      isOpen={isModalOpen}
      onOpenChange={handleModalClose}
      modalBodyContent={modalBodyContent}
      hideCloseButton={false}
      classModalBase="!max-w-[1200px] bg-card !w-full !border !border-border !h-[65vh] !rounded-2xl"
      classModalBackdrop="!bg-black/60 !backdrop-blur-sm"
      classModalBody="!overflow-auto !p-0 !h-full"
      classModalBodyWrapper="!overflow-auto !h-full"
      classModalContentWrapper="!h-full"
      classCloseBtn="!absolute !top-4 !right-4 !z-20"
      classCloseIcon="!w-3 !h-3"
      preventCloseOnOutsideClick={false}
      placement="center"
      scrollBehavior="inside"
    />
  );
});
PlayerDetail.displayName = "PlayerDetail";
export default PlayerDetail;
