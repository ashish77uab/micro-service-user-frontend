import React, { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { BarChart3, X } from "lucide-react";
import { usePicks } from "../../hooks/usePicks";
import {
  removePick,
  setPlayerId,
  setSelectedPlayerIdAndMatchId,
  setSelectedProjection,
} from "../../../../../redux/slices/matches.slice";
import toast from "react-hot-toast";
import { isMatchStarted, isWithinTwoHours, transformOddDetails } from "../../../../../constants/utility";
import { DemonsGoblinsIndicator } from "../DemonsGoblinsIndicator";
import { getProbabilityResult, ProbabilityEmoji } from "../ProbabilityEmoji";
import { getLineupsPostStructure } from "../../../../../redux/thunk/matches.thunks";
import { usePlayerTeamAbbreviations } from "../../hooks/usePlayerTeamAbbreviations";
import { useMatchCountdown } from "../../hooks/useMatchCountdown";
import PlayerInfo from "./PlayerInfo";
import FirePointsBadge from "./FirePointsBadge";
import Avatar from "./Avatar";
import ActionButtons from "./ActionButtons";
import { PLAY_TYPE_MAP } from "../../../../../constants";

const LAYOUTS = {
  grid: {
    container:
      "bg-player-card-background rounded-2xl p-2 flex flex-col items-center justify-center gap-2 w-full relative",
    avatar: "w-20 cursor-pointer h-20",
    avatarWrapper: "rounded-full overflow-hidden border-2 border-white",
    content: "w-full flex flex-col items-center justify-center gap-1",
    name: "text-base font-medium text-player-card-foreground text-center",
    vsText: "text-xs text-player-card-foreground  text-center",
    points: "text-sm text-player-card-foreground-600 text-center",
    buttonsWrapper: "flex w-full gap-2 mt-auto",
    buttonClass: "flex-1 min-w-0 w-full flex items-center justify-center",
    chartIcon: "absolute top-3 left-3 text-gray-700",
  },
  list: {
    container:
      "rounded-2xl py-3 px-3 bg-player-card-list border border-[#E6E6E6] flex flex-col lg:flex-row lg:items-center gap-3 relative",
    avatarAndContentWrapper:
      "flex items-start lg:items-center gap-3 flex-1 min-w-0",
    avatar: "w-12 h-12 cursor-pointer flex-shrink-0",
    avatarWrapper: "rounded-full overflow-hidden",
    content: "flex-1 min-w-0 flex flex-col gap-1",
    name: "text-sm font-semibold text-player-card-list-foreground truncate",
    league: "text-xs text-gray-600 flex items-center gap-1 flex-wrap",
    matchInfo: "text-xs text-player-card-list-foreground-700",
    points: "text-xs text-gray-600 mt-0.5",
    buttonsWrapper: " flex flex-col gap-2 px-3 w-full lg:w-auto ",
    buttonClass: "flex-1 lg:flex-none lg:min-w-[90px] min-h-[36px]",
    removeButton:
      "absolute top-2 right-2 p-1 hover:bg-gray-300 rounded-full text-player-card-list-foreground transition-colors cursor-pointer z-10",
  },
};


const ChartIcon = memo(({ variant, className, onClickCharticon }) => {
  if (variant !== "grid") return null;

  return (
    <BarChart3
      onClick={onClickCharticon}
      strokeWidth={3}
      className={`w-8 cursor-pointer hover:bg-gray-200 p-2 rounded-md font-bold h-8 ${className}`}
    />
  );
});
ChartIcon.displayName = "ChartIcon";



const RemoveButton = memo(({ variant, layout, onRemove }) => {
  if (variant !== "list") return null;

  return (
    <button
      onClick={onRemove}
      className={layout.removeButton}
      aria-label="Remove player"
    >
      <X className="w-4 h-4 text-player-card-list-foreground-600 hover:text-red-600" />
    </button>
  );
});
RemoveButton.displayName = "RemoveButton";



const PlayerPickCard = memo(

  ({ player, variant = "grid", getSelectedMarketLeagues }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);



    // const allOddsList = useMemo(() => transformOddDetails(player?.oddDetails), [player])
    const allOddsList = player?.oddDetails ?? [];

    const [selectedOdd, setSelectedOdd] = useState({});



    useEffect(() => {

      if (variant === 'grid') {
        setSelectedOdd(player?.oddDetails?.[0] ?? {});
      }
      else if (variant === 'list') {
        setSelectedOdd(player?.selectedOdd)
      }

    }, [player, variant])


    const dispatch = useDispatch();
    const {
      addOrUpdatePick,
      picks,
      picksById,
      canAddMorePicks,
      lineupConfiguration,
    } = usePicks();




    const { getTeamAbbreviation } = usePlayerTeamAbbreviations();
    const { t } = useTranslation();

    const picked = useMemo(() => picksById[player.id], [picksById, player.id]);

    const liveOdd = useSelector(
      state => state.matches.livePlayerOddsById[player?.providerOddId]
    );


    const { goblin, demon } = useSelector(
      state => state.general.siteDetails?.oddsSetting
    );



    const isMore = useMemo(
      () =>
        variant === "list" ? player.type === "more" : picked?.type === "more" && Number(picked?.selectedOdd?.value) === Number(selectedOdd?.value),
      [variant, player.type, picked?.type, selectedOdd?.value, picked?.selectedOdd]
    );

    const isLess = useMemo(
      () =>
        variant === "list" ? player.type === "less" : picked?.type === "less" && Number(picked?.selectedOdd?.value) === Number(selectedOdd?.value),
      [variant, player.type, picked?.type, selectedOdd?.value, picked?.selectedOdd]
    );

    const layout = useMemo(() => LAYOUTS[variant] || LAYOUTS.grid, [variant]);

    const vsTeamName = useMemo(() => {
      const {
        playerTeamId,
        homeTeamId,
        homeTeamName,
        awayTeamId,
        awayTeamName,
      } = player;

      if (playerTeamId === homeTeamId) {
        return awayTeamName;
      } else if (playerTeamId === awayTeamId) {
        return homeTeamName;
      }
      return null;
    }, [player]);

    const homeName = useMemo(() => {
      const {
        playerTeamId,
        homeTeamId,
        homeTeamName,
        awayTeamId,
        awayTeamName,
      } = player;

      if (playerTeamId === homeTeamId) {
        return homeTeamName;
      } else if (playerTeamId === awayTeamId) {
        return awayTeamName;
      }
      return null;
    }, [player]);









    const dispatchLineupIfNewPlayer = (selectedType) => {

      const pickDp3s = picks.filter((p) => p.id !== player?.id).map((p) => {
        const { selectedOdd: playerOdds } = p ?? {};
        return { dp3: Object.values(playerOdds?.odds ?? {})?.[0]?.dp3 };
      });




      if (pickDp3s.length > 0) {
        dispatch(
          getLineupsPostStructure({
            oddValues: [...pickDp3s, { dp3: Object.values(selectedOdd?.odds ?? {})?.[0]?.dp3 }],
          })
        );
      }

    };

    const handleMoreClick = useCallback(() => {
      if (!picked && !canAddMorePicks) {
        toast.error(
          `Player limit reached! Maximum ${lineupConfiguration?.maxPlayers} players allowed.`
        );
        return;
      }
      if (picked?.type === "more" && Number(picked?.selectedOdd?.value) === Number(selectedOdd?.value)) {
        handleRemove();
        return;
      }

      dispatchLineupIfNewPlayer('more');

      addOrUpdatePick({
        player,
        selectedOdd,
        type: "more",
        marketLeaguage: getSelectedMarketLeagues,
      });
    }, [
      picked,
      canAddMorePicks,
      lineupConfiguration?.maxPlayers,
      addOrUpdatePick,
      player,
      getSelectedMarketLeagues,
      selectedOdd
    ]);

    const handleLessClick = useCallback(() => {
      if (!picked && !canAddMorePicks) {
        toast.error(
          `Player limit reached! Maximum ${lineupConfiguration?.maxPlayers} players allowed.`
        );
        return;
      }
      if (picked?.type == "less" && Number(picked?.selectedOdd?.value) === Number(selectedOdd?.value)) {
        handleRemove();
        return;
      }
      dispatchLineupIfNewPlayer('less');

      addOrUpdatePick({
        player,
        selectedOdd,
        type: "less",
        marketLeaguage: getSelectedMarketLeagues,
      });
    }, [
      picked,
      canAddMorePicks,
      lineupConfiguration?.maxPlayers,
      addOrUpdatePick,
      player,
      getSelectedMarketLeagues,
      selectedOdd,
    ]);


    const handleRemove = useCallback(() => {
      const updatedDp3s = picks
        .filter((p) => p.id !== player.id)
        .map((p) => {
          const { selectedOdd } = p ?? {};
          return { dp3: Object.values(selectedOdd?.odds ?? {})?.[0]?.dp3 };
        });

      dispatch(removePick({ id: player.id }));
      if (updatedDp3s.length > 0) {
        dispatch(
          getLineupsPostStructure({
            oddValues: updatedDp3s,
          })
        );
      }
    }, [dispatch, picks, player.id]);


    const handleAvatarClick = useCallback(
      (player) => {
        dispatch(
          setSelectedPlayerIdAndMatchId({
            playerId: player.playerId,
            marketId: player.marketId,
          })
        );
        dispatch(setSelectedProjection(selectedOdd))
        dispatch(setPlayerId(player.playerId));
      },
      [dispatch, selectedOdd]
    );

    const handleModalOpen = useCallback(() => {
      setIsModalOpen(true);
    }, []);

    const getTeamAbbrivative = (name) => {
      return getTeamAbbreviation(getSelectedMarketLeagues, name);
    };

    const visibleAction = useMemo(() => {
      const { action } = getProbabilityResult(Object.values(selectedOdd?.odds ?? {})?.[0]?.dp3 || selectedOdd?.value, {
        goblin,
        demon
      });

      return action;
    }, [selectedOdd?.odds, selectedOdd?.value, goblin, demon]);



    const showTimer = isWithinTwoHours(player.fantasyMatch.matchTimeUtc);


    const msLeft = useMatchCountdown(player.fantasyMatch.matchTimeUtc, showTimer);
    const matchStarted = isMatchStarted(player.fantasyMatch.matchTimeUtc);



    useEffect(() => {
      if (matchStarted && picked) {
        handleRemove();
      }
    }, [matchStarted, picked, handleRemove]);




    const liveOddDetails = useMemo(() => {
      return liveOdd?.oddMoreValue ?? player.oddMoreValue;
    }, [liveOdd, player.oddMoreValue]);




    return (
      <div
        className={`${layout.container} ${variant === "grid" && picked
          ? "border-2 border-[#35C5CD]"
          : "border border-transparent"
          }`}
      >
        <ChartIcon
          onClickCharticon={() => handleAvatarClick(player)}
          variant={variant}
          className={layout.chartIcon}
        />
        <FirePointsBadge variant={variant} points={player?.pickCount} />

        {variant === "grid" &&
          (player?.oddDetails?.[0]?.dp3 || player?.oddDetails?.[0]?.value) && (
            <div
              onClick={handleModalOpen}
              className="absolute cursor-pointer right-2 lg:right-[.5rem] 2xl:right-[.3em] top-[15%] py-1 gap-1 items-center"
            >
              <ProbabilityEmoji
                odds={
                  Object.values(selectedOdd?.odds ?? {})?.[0]?.dp3 || selectedOdd?.value
                }
                variant="grid"
              />
            </div>
          )}

        <RemoveButton
          variant={variant}
          layout={layout}
          onRemove={handleRemove}
        />

        {variant === "list" ? (
          <>
            <div className={layout.avatarAndContentWrapper}>
              <Avatar
                player={player}
                layout={layout}
                onClickAvatar={() => handleAvatarClick(player)}
              />
              <PlayerInfo
                player={player}
                variant={variant}
                layout={layout}
                vsTeamName={getTeamAbbrivative(vsTeamName)}
                homeNameRaw={homeName}
                vsTeamNameRaw={vsTeamName}
                homeName={getTeamAbbrivative(homeName)}
                onModalOpen={handleModalOpen}
                // visibleAction={visibleAction}
                msLeft={msLeft}
                showTimer={showTimer}
                liveOddDetails={liveOddDetails}
                selectedOdd={selectedOdd}
              />
            </div>
            <ActionButtons
              layout={layout}
              isMore={isMore}
              variant={variant}
              isLess={isLess}
              onMoreClick={handleMoreClick}
              onLessClick={handleLessClick}
              t={t}
              visibleAction={visibleAction}
            />
          </>
        ) : (
          <>
            <Avatar
              player={player}
              layout={layout}
              onClickAvatar={handleAvatarClick}
            />
            <PlayerInfo
              player={player}
              variant={variant}
              layout={layout}
              vsTeamName={getTeamAbbrivative(vsTeamName)}
              homeName={getTeamAbbrivative(homeName)}
              homeNameRaw={homeName}
              vsTeamNameRaw={vsTeamName}
              onModalOpen={handleModalOpen}
              msLeft={msLeft}
              showTimer={showTimer}
              liveOddDetails={liveOddDetails}

              allOddsList={allOddsList}
              selectedOdd={selectedOdd}
              setSelectedOdd={setSelectedOdd}
            />
            <ActionButtons
              layout={layout}
              isMore={isMore}
              variant={variant}
              isLess={isLess}
              onMoreClick={handleMoreClick}
              onLessClick={handleLessClick}
              t={t}
              visibleAction={visibleAction}
            />
          </>
        )}

        <DemonsGoblinsIndicator
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          showIndicator={false}
        />
      </div>
    );
  }
);

PlayerPickCard.displayName = "PlayerPickCard";

export default PlayerPickCard;
