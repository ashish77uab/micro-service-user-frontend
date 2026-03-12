import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { usePicks } from "./usePicks";
import { removePick } from "../../../../redux/slices/matches.slice";
import toast from "react-hot-toast";
import { validateCorrelatedSelections } from "../../../../constants/utility";

const faqModalContent = (
  <div className="space-y-5 p-6">
    <p className="text-sm text-gray-to-white-600 leading-relaxed">
      Certain lineups with players that tied their projection, Did Not Play
      (DNP), or got Rebooted may have payouts that are different than standard.
      The table below shows the different reversion scenarios for this lineup.
    </p>

    <div className="space-y-5 mt-6">
      <div className="space-y-3 pb-5 border-b border-border">
        <p className="text-sm text-gray-to-white-700 font-semibold">
          If 1 player reverts, this lineup's payout will be
        </p>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-to-white-700">4 correct plays</span>
            <span className="px-3 py-1 bg-secondary text-white text-xs font-bold rounded">
              5X
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-to-white-700">3 correct plays</span>
            <span className="px-3 py-1 bg-secondary text-white text-xs font-bold rounded">
              0.75X
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3 pb-5 border-b border-border">
        <p className="text-sm text-gray-to-white-700 font-semibold">
          If 2 players revert, this lineup's payout will be
        </p>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-to-white-700">3 correct plays</span>
            <span className="px-3 py-1 bg-secondary text-white text-xs font-bold rounded">
              2.25X
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-to-white-700">2 correct plays</span>
            <span className="px-3 py-1 bg-secondary text-white text-xs font-bold rounded">
              1X
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3 pb-5 border-b border-border">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-to-white-700">
              If 3 players revert, this lineup's payout will be
            </span>
            <span className="px-3 py-1 bg-secondary text-white text-xs font-bold rounded">
              2X
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3 pb-5 border-b border-border">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-to-white-700">
              If 4 players revert, this lineup's payout will be
            </span>
            <span className="px-3 py-1 bg-secondary text-white text-xs font-bold rounded">
              1.05X
            </span>
          </div>
        </div>
      </div>
    </div>

    <p className="text-xs text-gray-to-white-500 mt-6 italic">
      *If this lineup does not accrue stats of 2+ players, the lineup will be
      refunded.
    </p>
  </div>
);

export const useSelectedLineup = () => {
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const [selectedPlay, setSelectedPlay] = useState(null);
  const [autoAccept, setAutoAccept] = useState(false);
  const { t } = useTranslation();
  const { isLoggedIn, userData } = useSelector((state) => state.auth);
  const { siteDetails } = useSelector((state) => state.general);
  const navigate = useNavigate();
  const { onSubmitLineups, loading, lineupConfiguration } = usePicks();
  const { picks, clearPicks, lineupConfigurationLoading } = usePicks();
  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);
  const [entryFee, setEntryFee] = useState(
    lineupConfiguration?.minimumEntryFee
  );



  const [selectionError, setSelectionError] = useState({
    type: 'error',
    message: '',
    isError: false,
  });



  const handleToggleAutoAccept = useCallback(() => {
    setAutoAccept((prev) => !prev);
  }, []);
  const { lineupPosts } = useSelector((state) => state.matches);
  const isPicks = picks?.length;

  const picksCount = useMemo(() => isPicks, [isPicks]);
  const walletAmount = userData?.wallets?.[0]?.amount;
  const getFirstPlaceMultiplier = (structure) => {


    const noOfSelectedPlayers = picks?.length ?? '1st';
    if (!Array.isArray(structure)) return 0;
    const firstPlaceObj = structure.find((item) =>
      Object.hasOwnProperty.call(item, noOfSelectedPlayers)
    );


    return firstPlaceObj ? Number(firstPlaceObj?.[noOfSelectedPlayers]) : 0;
  };

  const handleLogin = useCallback(() => {
    navigate("/?type=login");
  }, [navigate]);

  function getStartedPicks() {
    const now = new Date().getTime();
    return picks.filter((pick) => {
      const matchTime = pick?.fantasyMatch?.matchTimeUtc;
      if (!matchTime) return false;
      return new Date(matchTime) <= now;
    });
  }

  const handleBetPlacement = useCallback(async () => {
    try {
      const startedPicks = getStartedPicks(picks);
      if (startedPicks.length > 0) {
        startedPicks.forEach((pick) => {
          dispatch(removePick({ id: pick.id }));
        });
        toast.error(
          `${startedPicks.length} player${startedPicks.length > 1 ? "s were" : " was"
          } removed because the match already started.`
        );
        return;
      }
      if (picksCount < lineupConfiguration?.minPlayers) {
        toast.error(
          `You must select at least ${lineupConfiguration?.minPlayers} players to place a bet.`
        );
        return;
      }
      if (!selectedPlay) {
        toast.error(`You must select few more players to get the Play Mode.`);
        return;
      }
      const data = {
        selectedPlay: selectedPlay,
        entryFee: Number(entryFee),
      };
      await onSubmitLineups(data);
    } catch (error) {
      console.log(error);
    }
  }, [
    picksCount,
    lineupConfiguration?.minPlayers,
    selectedPlay,
    entryFee,
    onSubmitLineups,
  ]);



  const toWinAmount = useMemo(() => {
    if (!isPicks || picksCount === 0 || !lineupPosts || !entryFee) {
      return "0.00";
    }

    const configuration =
      lineupConfiguration?.playerConfiguration?.[0]?.[picksCount];





    const payoutMap = {
      flex: lineupPosts.flexPayoutStructure,
      power: lineupPosts.powerPayoutStructure,
    };

    const payoutStructure = payoutMap[selectedPlay];
    if (!payoutStructure) return "0.00";

    const multiplier = getFirstPlaceMultiplier(payoutStructure);
    if (!multiplier) return "0.00";

    const calculatedPrice = entryFee * multiplier;

    const cappedPrice = configuration?.maxPayout
      ? Math.min(calculatedPrice, configuration.maxPayout)
      : calculatedPrice;

    return cappedPrice.toFixed(2);
  }, [
    isPicks,
    picksCount,
    entryFee,
    selectedPlay,
    lineupPosts,
    lineupConfiguration,
  ]);







  useEffect(() => {
    setEntryFee(lineupConfiguration?.minimumEntryFee);
  }, [lineupConfiguration?.minimumEntryFee]);

  const { referralAmount } = useMemo(() => {
    const referralRaw = siteDetails?.referral;
    let referral = {};

    if (typeof referralRaw === "string") {
      try {
        referral = JSON.parse(referralRaw);
      } catch {
        referral = {};
      }
    } else if (typeof referralRaw === "object") {
      referral = referralRaw;
    }

    return { referralAmount: referral?.amount || 0 };
  }, [siteDetails?.referral]);




  const hasAtLeastTwoTeams = (players = []) => {
    const teams = new Set();

    for (const player of players) {
      teams.add(player.playerTeamId);
      if (teams.size >= 2) return true;
    }

    return false;
  };










  useEffect(() => {
    if (!picks || picks.length < 2) {
      setSelectionError({ message: '', isError: false, type: null });
      return;
    }

    if (!hasAtLeastTwoTeams(picks)) {
      setSelectionError({
        message: 'Selected players should be from different teams!',
        type: 'Error',
        isError: true
      });
      return;
    }

    const correlationResult = validateCorrelatedSelections(picks);

    console.log(correlationResult , 'is valud');
    

    if (!correlationResult.isValid) {
      setSelectionError({
        message: correlationResult.message,
        isError: true,
        type: 'Error'
      });
      return;
    }
    setSelectionError({
      message: '',
      isError: false,
      type: null
    });

  }, [picks]);





  return {
    referralAmount,
    toWinAmount,
    handleBetPlacement,
    handleLogin,
    error,
    setError,
    walletAmount,
    handleToggleAutoAccept,
    autoAccept,
    setIsFaqModalOpen,
    setSelectedPlay,
    isFaqModalOpen,
    clearPicks,
    lineupConfigurationLoading,
    faqModalContent,
    t,
    isLoggedIn,
    loading,
    picks,
    dispatch,
    selectedPlay,
    lineupConfiguration,
    entryFee,
    setEntryFee,
    selectionError
  };
};
