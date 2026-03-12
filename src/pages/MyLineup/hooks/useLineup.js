import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getLineupConfig } from "../../../redux/thunk/matches.thunks";
import { PER_PAGE, SOCKET_EVENTS, SOCKET_URLS } from "../../../socket/config";
import { resetGetLineupConfig, updateLineUp } from "../../../redux/slices/matches.slice";
import useSocket from "../../../socket/hooks/useMySocket";
import { getAccessToken } from "../../../network/storageUtils";

const { VITE_APP_SOCKET_URL } = import.meta.env;


export const useLineup = () => {
  const [activeTab, setActiveTab] = useState("open");
  const dispatch = useDispatch();

  const {
    getLineupConfigs,
    getLineupConfigHasMore,
    getLineupConfigsPage,
    getLineupConfigsStatus
  } = useSelector(state => state.matches);
  const [itemsPerPage] = useState(PER_PAGE);
  const lineups = useMemo(() => {
    const apiLineups = getLineupConfigs?.data?.lineups || [];
    const transformedLineups = apiLineups.map(lineup => {
      const playerNames = lineup.picks.map(pick => pick.players?.name);
      const playerImages = lineup.picks.map(p => p.players?.image)
      const pickCount = lineup.picks.length;
      const contestType = `${pickCount}-Pick`;

      return {
        id: lineup.id,
        type: contestType,
        amount: parseFloat(lineup.entryFeePaid) || 0,
        entry: parseFloat(lineup.entryFeePaid) || 0,
        contest: lineup.payoutMode === 'POWER' ? 'Power Play' : 'Flex Play',
        players: playerNames,
        playerImages: playerImages,
        won: lineup.status,
        status: lineup.status,
        winningAmount: lineup.winningAmount,
        payoutAmount: lineup.payoutAmount,
        picks: lineup.picks,
        eventTime: lineup.eventTime,
        ...lineup
      };
    });

    return {
      open: activeTab === "open" ? transformedLineups : [],
      past: activeTab === "past" ? transformedLineups : [],
    };
  }, [getLineupConfigs, activeTab]);

  const [stats] = useState({
    lineupsWon: 1,
    amountWon: 237.5,
  });
  useEffect(() => {
    dispatch(resetGetLineupConfig());

    const isFilter = activeTab === "past" ? "past" : "pending";
    dispatch(getLineupConfig({
      filter: isFilter,
      page: 1,
      limit: itemsPerPage,
    }));
  }, [activeTab, dispatch, itemsPerPage]);

  useEffect(() => {
    if (getLineupConfigsPage > 1) {
      const isFilter = activeTab === "past" ? "past" : "pending";
      dispatch(getLineupConfig({
        filter: isFilter,
        page: getLineupConfigsPage,
        limit: itemsPerPage,
      }));
    }
  }, [getLineupConfigsPage, dispatch, itemsPerPage, activeTab]);
  const statistics = getLineupConfigs?.data?.statistics || []



  const handleData = (data) => {
    dispatch(updateLineUp(data))
  }

  const token = getAccessToken();
  useSocket(
    `${VITE_APP_SOCKET_URL}${SOCKET_URLS.private}`,
    SOCKET_EVENTS.EARLY_PAYOUT,
    handleData,
    null,
    token
  );

  return {
    activeTab,
    setActiveTab,
    // userData,
    lineups,
    statistics,
    stats,
    hasMore: getLineupConfigHasMore,
    isLoading: getLineupConfigsStatus === "loading",
  };
};