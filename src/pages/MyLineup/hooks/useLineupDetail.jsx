
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from "react-hot-toast";
import * as htmlToImage from "html-to-image";
import { groupByLeagueAndMatch } from '../../../constants/utility';
import { usePlayerTeamAbbreviations } from '../../home/Matches/hooks/usePlayerTeamAbbreviations';
import { getLineupConfigurations } from '../../../redux/thunk/matches.thunks';
import { enableEarlyPayoutThunk } from '../../../redux/thunk/fantasy.thunk';

const useLineupDetail = () => {
  const dispatch = useDispatch();
  const { siteDetails } = useSelector((state) => state.general);
  const { lineupDetails, lineupDetailsLoading, lineupConfiguration, leaderBoardList } = useSelector((state) => state.matches);



  const { earlyPayoutEnableSubmitting,
    earlyPayoutEnable, } = useSelector((state) => state.fantasy);



  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [showDetails, setShowDetails] = useState(false);
  const shareRef = useRef(null);
  const menuButtonRef = useRef(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const PICKS_PER_PAGE = 2;
  const totalPicks = lineupDetails?.picks?.length || 0;
  const totalPages = Math.ceil(totalPicks / PICKS_PER_PAGE);



  const { getTeamAbbreviation } = usePlayerTeamAbbreviations();





  useEffect(() => {
    dispatch(getLineupConfigurations());
  }, [])




  const formattedPicks = groupByLeagueAndMatch(lineupDetails?.picks ?? []).sort(
    (a, b) => (b?.status === "live") - (a?.status === "live")
  );









  const currentPagePicks = formattedPicks;

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const payMode = lineupDetails?.payoutMode === "FLEX" ? "Flex Play" : "Power Play";

  const handleTransactionClick = () => {
    navigate("/lineup-transactions-log");
  };
  const handleSave = async () => {
    if (!shareRef.current) return;

    setSaving(true);

    try {
      const dataUrl = await htmlToImage.toPng(shareRef.current, {
        backgroundColor: "#ffffff",
        pixelRatio: 2,
      });

      const link = document.createElement("a");
      link.download = `lineup-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();

      toast.success("Lineup saved successfully!");
    } catch (err) {
      console.error("html-to-image error:", err);
      toast.error("Failed to save lineup. Try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleShareClick = () => {
    setShowMenu(false);
    setShowShareModal(true);
  };

  const getWinAmount = (entryFee) => {
    const payoutStructure = lineupDetails?.payoutStructure;


    const configuration = lineupConfiguration?.lineupConfigurations?.playerConfiguration?.[0]?.[totalPicks];




    const getData =
      lineupDetails?.payoutMode === "FLEX"
        ? payoutStructure?.flexPayoutStructure
        : payoutStructure?.powerPayoutStructure;

    if (!Array.isArray(getData) || !totalPicks) return 0;

    const match = getData.find(item => item[totalPicks] !== undefined);


    const multiplier = match ? Number(match[totalPicks]).toFixed(2) : 0;

    const calculatedPrice = entryFee * multiplier;

    const cappedPrice = configuration?.maxPayout
      ? Math.min(calculatedPrice, configuration?.maxPayout)
      : calculatedPrice;

    return {
      multiplier: multiplier,
      amount: cappedPrice
    };
  };

  const isPendingSettalement = lineupDetails?.picks?.every(c => c?.playerOdds?.fantasyMatch?.status === "completed") || false







  const handleEarlyPayout = () => {
    dispatch(enableEarlyPayoutThunk({ lineupId: lineupDetails?.id }))
  }





  return {
    currentPage,
    siteDetails,
    showDetails,
    setShowDetails,
    handleNext,
    handlePrevious,
    totalPages,
    lineupDetails,
    payMode,
    currentPagePicks,
    totalPicks,
    handleTransactionClick,
    saving,
    setSaving,
    handleSave,
    shareRef,
    handleShareClick,
    menuButtonRef,
    showShareModal,
    showMenu,
    setShowShareModal,
    setShowMenu,
    dispatch,
    lineupDetailsLoading,
    getWinAmount,
    isPendingSettalement,
    getTeamAbbreviation,


    handleEarlyPayout,
    earlyPayoutEnableSubmitting,
    leaderBoardList,
  };
};

export default useLineupDetail;