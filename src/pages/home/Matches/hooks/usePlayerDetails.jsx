import toast from "react-hot-toast";
import { usePicks } from "./usePicks";
import { useDispatch, useSelector } from "react-redux";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getLineupsPostStructure,
  matchPlayerById,
} from "../../../../redux/thunk/matches.thunks";
import {
  clearSelectedProjection,
  removePick,
  setSelectedPlayerIdAndMatchId,
} from "../../../../redux/slices/matches.slice";
import { formatDateWithTime, GetInitials } from "../../../../constants/utility";
import { PLAY_TYPE_MAP } from "../../../../constants";

const usePlayerDetails = ({ getSelectedMarketLeagues }) => {
  const [indexKey, setIndexKey] = useState(0);
  const [direction, setDirection] = useState("left");

  const dispatch = useDispatch();
  const {
    playerDetail,
    playerDetailLoading,
    getAllPlayers,
    selectedPlayerIdAndMatchId,
    selectedPlayerProjection
  } = useSelector((state) => state.matches);

  const { picks, addOrUpdatePick, picksById, canAddMorePicks, lineupConfiguration } = usePicks();

  const allPlayers = getAllPlayers;
  const current = selectedPlayerIdAndMatchId;



  const currentIndex = allPlayers.findIndex(
    (p) => p.playerId === current.playerId && p.marketId === current.marketId
  );



  const currentPlayer = currentIndex !== -1 ? allPlayers[currentIndex] : null;
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < allPlayers.length - 1;
  const averageScore = playerDetail?.avgScore || 0;



  const handleRemove = useCallback(() => {
    const updatedOddsIds = picks
      .filter((p) => p.id !== currentPlayer.id)
      .map((p) => {
        const { selectedOdd } = p ?? {};
        return { dp3: Object.values(selectedOdd?.odds ?? {})?.[0]?.dp3 }
      });

    dispatch(removePick({ id: currentPlayer.id }));
    if (updatedOddsIds.length > 0) {
      dispatch(
        getLineupsPostStructure({
          oddValues: updatedOddsIds,
        })
      );
    }
  }, [dispatch, picks, currentPlayer.id]);



  const fetchPlahyerDetail = (player) => {
    if (!player?.playerId) return;
    dispatch(matchPlayerById(player));
  };


  useEffect(() => {
    fetchPlahyerDetail(selectedPlayerIdAndMatchId);
  }, [selectedPlayerIdAndMatchId]);


  useEffect(() => () => dispatch(clearSelectedProjection()), []);




  const hasPlayerData = useMemo(() => {
    return playerDetail?.results && playerDetail.results.length > 0;
  }, [playerDetail]);

  const { selectedMarketId } = useSelector((state) => state.leagues);


  const picked = picksById[currentPlayer.id];

  const statsData = useMemo(() => {
    if (!playerDetail?.results) return [];
    return playerDetail.results
      .map((match) => ({
        totalScore: match.totalScores ? match.totalScores : "0",
        opponent: GetInitials(match.opponentTeamName, false),
        matchTime: formatDateWithTime(match.matchTimeUTC),
        matchTimeUTC: match.matchTimeUTC,
        scoreValue: match.totalScores ? parseInt(match.totalScores) : 0,
      }))
      .sort((a, b) => {
        if (!a.matchTimeUTC || !b.matchTimeUTC) return 0;
        return new Date(b.matchTimeUTC) - new Date(a.matchTimeUTC);
      });
  }, [playerDetail]);

  const graphData = useMemo(() => {
    return statsData;
  }, [statsData]);
  const maxScore = useMemo(() => {
    const scoresWithData = statsData.map((s) => s.scoreValue);

    if (scoresWithData.length === 0) return 60;
    const max = Math.max(
      ...scoresWithData,
      averageScore || 0,
      currentPlayer?.oddLessValue || 0
    );

    if (max === 0) return 60;

    return Math.ceil(max / 10) * 10;
  }, [statsData, averageScore, currentPlayer?.oddLessValue]);

  const yAxisValues = useMemo(() => {
    const step = maxScore / 3;
    return [maxScore, Math.round(step * 2), Math.round(step), 0];
  }, [maxScore]);

  if (!currentPlayer) return null;

  const handlePrevPlayer = () => {
    if (!canGoPrev) return;
    if (currentIndex > 0) {
      const prevPlayer = allPlayers[currentIndex - 1];
      dispatch(
        setSelectedPlayerIdAndMatchId({
          playerId: prevPlayer.playerId,
          marketId: prevPlayer.marketId,
        })
      );
    }
  };
  const dispatchLineupIfNewPlayer = (selectedType) => {


    const pickDp3s = picks.filter((p) => p.id !== currentPlayer?.id).map((p) => {
      const { selectedOdd: playerOdd } = p ?? {};
      return { dp3: Object.values(playerOdd?.odds ?? {})?.[0]?.dp3 };
    });




    if (pickDp3s.length > 0) {

      dispatch(
        getLineupsPostStructure({
          oddValues: [...pickDp3s, { dp3: Object.values(selectedPlayerProjection?.odds ?? {})?.[0]?.dp3 }],
        })
      );
    }
  };


  const handleNextPlayer = () => {
    if (!canGoNext) return;

    if (currentIndex < allPlayers.length - 1) {
      const nextPlayer = allPlayers[currentIndex + 1];
      dispatch(
        setSelectedPlayerIdAndMatchId({
          playerId: nextPlayer.playerId,
          marketId: nextPlayer.marketId,
        })
      );
    }
  };

  const handleMoreClick = () => {
    if (!picked && !canAddMorePicks) {
      toast.error(
        `Player limit reached! Maximum ${lineupConfiguration?.maxPlayers} players allowed.`
      );
      return;
    }

    if (picked?.type == "more") {
      handleRemove();
      return;
    }
    dispatchLineupIfNewPlayer('more');
    addOrUpdatePick({
      player: currentPlayer,
      type: "more",
      selectedOdd: selectedPlayerProjection,
      marketLeaguage: getSelectedMarketLeagues,
    });
  };

  const handleLessClick = () => {
    if (!picked && !canAddMorePicks) {
      toast.error(
        `Player limit reached! Maximum ${lineupConfiguration?.maxPlayers} players allowed.`
      );
      return;
    }
    if (picked?.type == "less") {
      handleRemove();
      return;
    }
    dispatchLineupIfNewPlayer('less');
    addOrUpdatePick({
      player: currentPlayer,
      selectedOdd: selectedPlayerProjection,
      type: "less",
      marketLeaguage: getSelectedMarketLeagues,
    });
  };


  const isMore = picked?.type === "more";
  const isLess = picked?.type === "less";

  const handleNext = () => {
    setDirection("right");
    setIndexKey((prev) => prev + 1);
    handleNextPlayer();
  };

  const handlePrev = () => {
    setDirection("left");
    setIndexKey((prev) => prev + 1);
    handlePrevPlayer();
  };

  const CHART_HEIGHT = 240;

  const projectionLinePosition = currentPlayer?.oddLessValue
    ? (currentPlayer?.oddLessValue / maxScore) * CHART_HEIGHT
    : 0;






  return {
    isLess,
    isMore,
    handleLessClick,
    averageScore,
    handleMoreClick,
    // statsData,
    handleNextPlayer,
    fantasyMatch: currentPlayer?.fantasyMatch || {},
    homeTeamName:
      playerDetail?.results?.[0]?.playerTeamName || currentPlayer?.homeTeamName,
    fantasyPlayer: currentPlayer?.fantasyPlayer || [],
    canGoNext,
    canGoPrev,
    name: playerDetail?.results?.[0]?.playerName || currentPlayer?.name,
    handlePrevPlayer,
    dispatch,
    oddDetails: currentPlayer?.oddDetails || [],
    getAllPlayers,
    playerDetail,
    selectedMarketId,
    hasPlayerData,
    playerDetailLoading,
    oddLessValue: currentPlayer?.oddLessValue || "",
    indexKey,
    handleNext,
    handlePrev,
    direction,
    projectionLinePosition,
    graphData,
    yAxisValues,
    statsData,
    CHART_HEIGHT,
    maxScore,
  };
};
export default usePlayerDetails;
