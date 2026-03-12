import { useDispatch, useSelector } from "react-redux";
import { isMatchStarted } from "../../../../constants/utility";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import useSocket from "../../../../socket/hooks/useMySocket";
import { PER_PAGE, SOCKET_EVENTS, SOCKET_URLS } from "../../../../socket/config";
import { clearPlayers, clearSearchQuery, resetPagination, setCurrentMarketId, setSelectedLeagueId, updateLivePlayerOdds } from "../../../../redux/slices/matches.slice";
import { getLineupConfigurations, getPickempayout, matchPlayers } from "../../../../redux/thunk/matches.thunks";
import { marketsForLeagues } from "../../../../redux/thunk/leagues.thunk";
import { usePicks } from "./usePicks";
import { useTranslation } from "react-i18next";
import { getAccessToken } from "../../../../network/storageUtils";
import useIsMobile from "../../../../hooks/useIsMobile";
import { clearSelectedGameMatches } from "../../../../redux/slices/leagues.slice";
import useDebounce from "../../../../hooks/useDebounce";
const { VITE_APP_SOCKET_URL } = import.meta.env;

export function useMatches(tabs) {
  const {
    matches,
    playersFlat,
    searchQuery,
    status,
    error,
    page,
    hasMore,
    totalCount,
    currentMarketId,
    playerId
  } = useSelector((s) => s.matches);
  const debouncedSearch = useDebounce(searchQuery, 300);
  const q = (debouncedSearch || "").trim().toLowerCase();

  const filteredPlayers = (q ? playersFlat.filter(p =>
    (p?.name || "").toLowerCase().includes(q)
  ) : playersFlat).filter(p => !isMatchStarted(p.fantasyMatch.matchTimeUtc));


  console.log(playersFlat.length, filteredPlayers.length, "searchQuery")

  const [showSelectPicksSection, setShowSelectPicksSection] = useState(false)
  const isMobile = useIsMobile(650);
  const [itemsPerPage] = useState(PER_PAGE);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(
    tabs?.length > 0 ? Number(tabs[0].id) : null
  );
  const token = getAccessToken();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const fetchingRef = useRef(false);
  const previousMarketIdRef = useRef(null);
  const previousLeagueIdRef = useRef(null);
  const { picks } = usePicks();
  const { selectedMarketId, markets, applySelectedGames, selectedGameMatches } =
    useSelector((state) => state.leagues);

  const { upComingAndLiveMatches } = useSelector((state) => state.general);

  const liveMatches = upComingAndLiveMatches?.liveMatches ?? [];

  useEffect(() => {
    if (selectedId !== null && selectedId !== previousLeagueIdRef.current) {
      previousLeagueIdRef.current = selectedId;
      dispatch(clearPlayers());
      dispatch(resetPagination());
      dispatch(clearSelectedGameMatches());
      dispatch(marketsForLeagues(selectedId));
    }
  }, [dispatch, selectedId]);

  useEffect(() => {
    if (selectedMarketId && selectedMarketId !== previousMarketIdRef.current) {
      previousMarketIdRef.current = selectedMarketId;
      dispatch(clearPlayers());
      dispatch(resetPagination());
      dispatch(setCurrentMarketId(selectedMarketId));
    }
  }, [selectedMarketId, dispatch]);
  useEffect(() => {
    dispatch(resetPagination());
    dispatch(clearSearchQuery());
  }, []);

  useEffect(() => {
    fetchingRef.current = false;
  }, [debouncedSearch]);
  useEffect(() => {
    console.log('callingApi', 1)
    if (!selectedMarketId) {
      dispatch(clearPlayers());
      return;
    }
    console.log('callingApi', 2)
    if (currentMarketId !== selectedMarketId) {
      return;
    }
    console.log(fetchingRef, 'callingApi', 3)
    if (fetchingRef.current) {
      return;
    }
    console.log('callingApi', 4)
    const marketExists = markets?.fantasyMarkets?.some(
      (market) => market.id === selectedMarketId
    );
    console.log('callingApi', 5)
    if (!marketExists) {
      dispatch(clearPlayers());
      return;
    }
    console.log('callingApi', 6)
    fetchingRef.current = true;
    console.log('callingApi', 7)
    const params = {
      perPage: itemsPerPage,
      page,
      marketId:
        selectedMarketId !== "all"
          ? Number(selectedMarketId)
          : selectedMarketId,
      search: debouncedSearch.trim(),
      leagueId: selectedId,
    };
    console.log('callingApi', 8)
    if (applySelectedGames && selectedGameMatches?.length > 0) {
      //  delete params.marketId;
      params.matchIds = selectedGameMatches;
    }
    console.log('callingApi', 9)
    dispatch(matchPlayers(params)).finally(() => {
      fetchingRef.current = false;
    });
    console.log('callingApi', 10)
  }, [
    dispatch,
    selectedMarketId,
    currentMarketId,
    page,
    debouncedSearch,
    itemsPerPage,
    markets,
    applySelectedGames,
    selectedGameMatches?.length,
  ]);

  const searchQueryRef = useRef(debouncedSearch);
  useEffect(() => {
    if (searchQueryRef.current !== debouncedSearch) {
      dispatch(resetPagination());
      searchQueryRef.current = debouncedSearch;
    }
  }, [debouncedSearch, dispatch]);
  useEffect(() => {
    dispatch(resetPagination());
    dispatch(clearPlayers());
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(getLineupConfigurations());
      dispatch(getPickempayout());
    }, 1000);
    return () => clearTimeout(timer);
  }, [dispatch]);

  useEffect(() => {
    dispatch(setSelectedLeagueId(selectedId));
  }, [selectedId, dispatch]);

  const getSelectedMarketLeagues = useMemo(() => {
    const selectedLeague = tabs?.find((c) => c.id == selectedId);
    return selectedLeague?.name;
  }, [selectedId, tabs]);

  const toggleModal = useCallback(() => {
    setIsModalOpen((prev) => !prev);
  }, []);
  const handleCancelSearch = useCallback(() => {
    dispatch(clearSearchQuery());
    dispatch(resetPagination());
  }, [dispatch]);

  const handleTabSelection = useCallback((key) => {
    handleCancelSearch();
    setSelectedId(Number(key));
  }, []);
  const handleOddsData = (data) => {
    console.log("liveOddsData:", data);
    dispatch(updateLivePlayerOdds(data))
  };

  const socketQuery = () => {
    if (!selectedId) return;
    if (!selectedMarketId || selectedMarketId == "all") {
      return { leagueId: selectedId };
    }
    return {
      leagueId: selectedId,
      marketId: selectedMarketId,
    };
  };

  useSocket(
    `${VITE_APP_SOCKET_URL}${SOCKET_URLS.odds}`,
    SOCKET_EVENTS.UPDATE_ODDS,
    handleOddsData,
    socketQuery(),
    token
  );
  const handleShowSelectPicksSections = () => {
    setShowSelectPicksSection(!showSelectPicksSection)
  }
  useEffect(() => {
    if (picks?.length > 0) {
      setShowSelectPicksSection(true)
    }
  }, [picks])
  return {
    matches,
    playersFlat,
    filteredPlayers,
    searchQuery,
    status,
    error,
    page,
    hasMore,
    totalCount,
    // 
    playerId,
    handleShowSelectPicksSections,
    handleTabSelection,
    toggleModal,
    getSelectedMarketLeagues,
    isMobile,
    isModalOpen,
    t,
    selectedId,
    handleCancelSearch,
    dispatch,
    showSelectPicksSection,
    liveMatches
  };
}
