
import React, { useEffect, useState, useCallback, useRef } from "react";
import CustomModalDialog from "../../common/CustomModalDialog/CustomModalDialog";
import CustomButton from "../../common/CustomButton/CustomButton";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { gameMatches } from "../../../redux/thunk/leagues.thunk";
import { formatDateWithTime } from "../../../constants/utility";
import { 
  setApplySelectedGames, 
  setSelectedGameMatches,
  incrementGameMatchesPage,
  resetGameMatchesPagination 
} from "../../../redux/slices/leagues.slice";
import { LastElementInView } from "../../../hooks/LastElementInView";
import { PER_PAGE } from "../../../socket/config";
import { resetPagination } from "../../../redux/slices/matches.slice";

const GameTile = ({ team1, team2, time, isSelected = false, onClick }) => (
  <button
    onClick={onClick}
    className={`p-3 w-full cursor-pointer overflow-hidden rounded-lg border-2 transition-all duration-200 ${
      isSelected 
        ? 'border-[#35C5CD] bg-teal-50' 
        : 'bg-[#DFDFDF] border-transparent hover:border-gray-300'
    }`}
  >
    <div className="text-start w-full">
      <div className="text-sm font-medium text-gray-900 mb-1 break-words">
        {team1}
      </div>
      <div className="text-sm font-medium text-gray-900 mb-1 break-words">
        {team2}
      </div>
      <div className="text-xs text-gray-500">{time}</div>
    </div>
  </button>
);

const CFBGamesModal = React.memo(({ isOpen, selectedId, onClose }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [selectedGames, setSelectedGames] = useState([]);
  const fetchingRef = useRef(false);
  const previousLeagueIdRef = useRef(null);
  const [itemsPerPage] = useState(PER_PAGE);
  const { selectedGameMatches } = useSelector(
    (state) => state.leagues
  );
  const { 
    gameMatchesFlat, 
    gameMatchesStatus, 
    gameMatchesHasMore,
    gameMatchesPage 
  } = useSelector(state => state.leagues);

  useEffect(() => {
    if (isOpen && selectedId && selectedId !== previousLeagueIdRef.current) {
      previousLeagueIdRef.current = selectedId;
      dispatch(resetGameMatchesPagination());
      setSelectedGames([]);
    }
  }, [dispatch, isOpen, selectedId]);

  useEffect(() => {
    if (!isOpen || !selectedId) {
      return;
    }

    if (fetchingRef.current) {
      return;
    }

    fetchingRef.current = true;

    dispatch(gameMatches({
      leagueId: selectedId,
      page: gameMatchesPage,
      perPage: itemsPerPage
    })).finally(() => {
      fetchingRef.current = false;
    });
  }, [dispatch, isOpen, itemsPerPage, selectedId, gameMatchesPage]);

  const toggleGame = (gameId) => {
    
      setSelectedGames((prev)=>{
        if(prev.includes(gameId)){
          return prev.filter((id)=>id !== gameId)
        }
        return [...prev,gameId]
      });
    
  };
  
  const selectAll = () => {
    if (gameMatchesFlat?.length > 0) {
      setSelectedGames(gameMatchesFlat.map(g => g.id));
    }
  };
  
  const reset = () => {
    setSelectedGames([]);
    dispatch(setSelectedGameMatches([]));
  };

  const handleLastElementInView = useCallback(
    (isVisible) => {
      if (isVisible && gameMatchesHasMore && gameMatchesStatus !== "loading" && !fetchingRef.current) {
        dispatch(incrementGameMatchesPage());
      }
    },
    [gameMatchesHasMore, gameMatchesStatus, dispatch]
  );
    
  // const selectedAndApplyiedGames = [
  //   ...new Set([...selectedGameMatches, ...selectedGames])
  // ];
  useEffect(() => {
    if (isOpen) {
      setSelectedGames(selectedGameMatches ?? []);
    }
  }, [isOpen, selectedGameMatches]);
  
  const  selectedMatches=selectedGames.length > 0
  const handleApply = () => {
    dispatch(resetPagination())
    if (selectedMatches) {
      dispatch(setApplySelectedGames(true));
      dispatch(setSelectedGameMatches(selectedGames));
    } else {
      dispatch(setApplySelectedGames(false));
      dispatch(setSelectedGameMatches(selectedGames));
    }
    onClose();
    dispatch(resetGameMatchesPagination())
    // setSelectedGames([])
  };
  
  const modalBodyContent = (
    <div className="px-2 pb-2">
      {/* Upcoming Games Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-to-white-700">
          {t("upcomingGamesPopup.upcomingGames")}
        </h3>
        <CustomButton 
          onClick={selectAll}
          className="!p-0 !min-w-0 !h-auto text-[#35C5CD] hover:text-[#2eb4bc] text-sm font-medium !bg-transparent"
        >
          {t("upcomingGamesPopup.selectAll")}
        </CustomButton>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 overflow-x-hidden mb-6 max-h-64 overflow-y-auto custom-scrollbar">
        {gameMatchesFlat?.map((game, index) => {
          const isLastItem = index === gameMatchesFlat.length - 1;
          
          return isLastItem ? (
            <LastElementInView
              key={game.id || `game-${index}`}
              index={index}
              length={gameMatchesFlat.length}
              isInView={handleLastElementInView}
              block={gameMatchesStatus === "loading"}
            >
              <GameTile
                team1={game.homeTeamName}
                team2={game.awayTeamName}
                time={formatDateWithTime(game.matchTimeUtc)}
                isSelected={selectedGames.includes(game.id)}
                onClick={() => toggleGame(game.id)}
              />
            </LastElementInView>
          ) : (
            <GameTile
              key={game.id || `game-${index}`}
              team1={game.homeTeamName}
              team2={game.awayTeamName}
              time={formatDateWithTime(game.matchTimeUtc)}
              isSelected={selectedGames.includes(game.id)}
              onClick={() => toggleGame(game.id)}
            />
          );
        })}
        
        {/* Loading Indicator */}
        {gameMatchesStatus === "loading" && (
          <div className="col-span-full flex justify-center items-center py-4">
            <div className="flex space-x-2">
              <div
                className="w-3 h-3 bg-[#35C5CD] rounded-full animate-bounce"
                style={{ animationDelay: "0ms" }}
              />
              <div
                className="w-3 h-3 bg-[#35C5CD] rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              />
              <div
                className="w-3 h-3 bg-[#35C5CD] rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          </div>
        )}

        {/* No Games Message */}
        {!gameMatchesFlat?.length && gameMatchesStatus !== "loading" && (
          <div className="col-span-full text-center py-8 text-gray-500">
            { "No upcoming games available"}
          </div>
        )}
      </div>
      
      {/* Action Buttons */}
      <div className="flex gap-3">
        <CustomButton 
        disabled={!selectedMatches}
          onClick={reset} 
          className="flex-1 !bg-white !border !border-gray-300 hover:!bg-gray-50 !text-gray-700 !font-semibold !py-3 !rounded-lg"
        >
          {t("buttonText.reset")}
        </CustomButton>
        <CustomButton 
         disabled={!selectedMatches}
          onClick={handleApply} 
          className="flex-1 !bg-[#35C5CD] hover:!bg-[#2eb4bc] !text-white !font-semibold !py-3 !rounded-lg"
        >
          {t("buttonText.apply")}
        </CustomButton>
      </div>
    </div>
  );

  return (
    <CustomModalDialog 
      isOpen={isOpen} 
      onOpenChange={(open) => {
        if (!open) {
          dispatch(resetGameMatchesPagination())
          setSelectedGames([]);
          if(!selectedMatches){
            dispatch(setApplySelectedGames(false));
          }
          onClose();
        }
      }}
      
      modalHeaderTitle={t("upcomingGamesPopup.cfbGames")}
      modalBodyContent={modalBodyContent}
      hideCloseButton={false}
      classModalBase="!max-w-2xl !border !border-none !rounded-lg px-6 !py-5"
      classModalBackdrop="!bg-black/60"
      classModalHeader="!mb-4 !pb-0"
      classModalHeaderTitle="!text-gray-to-white-900 !text-lg !font-semibold"
      classModalBody="!overflow-visible !pt-0"
      classModalBodyWrapper="!overflow-visible"
      classCloseBtn="!absolute !top-4 !right-4 !text-gray-400 hover:!text-gray-600"
      classCloseIcon="!w-3 !h-3 !text-gray-400"
      preventCloseOnOutsideClick={true}
      placement="center"
      scrollBehavior="inside"
    />
  );
});

export default CFBGamesModal;