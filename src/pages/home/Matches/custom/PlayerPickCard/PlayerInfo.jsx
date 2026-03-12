import { memo } from "react";
import { formatCountdown, formatTimeWithDay, GetInitials } from "../../../../../constants/utility";
import { ProbabilityEmoji } from "../ProbabilityEmoji";
import { ArrowRightLeft } from 'lucide-react';
import { Button } from "@heroui/react";


const PlayerInfo = memo(
  ({ player, variant, layout, vsTeamName, homeName, onModalOpen, homeNameRaw, vsTeamNameRaw, showTimer, msLeft, liveOddDetails, allOddsList, selectedOdd, setSelectedOdd }) => {



    const league = player?.fantasyLeague?.name;


    const isMma = league === 'MMA';

    const playerPosition = isMma ? 'F' : player?.fantasyPlayer?.position;


    const homeNameFinal = isMma ? homeNameRaw : homeName;


    const playerNameWithPosition = playerPosition
      ? `${homeNameFinal}-${playerPosition}`
      : homeName;






    const handleOddChange = () => {
      if (allOddsList.length === 0) return;

      const currentIndex = allOddsList?.findIndex(
        (odd) => odd?.value === selectedOdd?.value
      );
      const safeIndex = currentIndex === -1 ? 0 : currentIndex;

      const nextIndex = (safeIndex + 1) % allOddsList.length;


      setSelectedOdd(allOddsList?.[nextIndex]);
    };



    const hideIfSingleOdd = allOddsList?.length < 2;




    return (
      <div className={layout.content}>
        {variant === "grid" && player && homeName && (
          // <p className={layout.vsText}>{GetInitials(homeName,false)}</p>
          <p className={`font-semibold ${layout.vsText}`}>
            {playerNameWithPosition}
          </p>
        )}

        <h3 className={layout.name}>{player.name}</h3>

        {/* {variant === "grid" && player && vsTeamName && (
            
            <p className={`font-normal ${layout.vsText}`}>
              @ <span className="font-semibold px-1">{vsTeamName}</span>
              {formatTimeWithDay(player.fantasyMatch.matchTimeUtc)}
            </p>
          )} */}
        {variant === "grid" && player && vsTeamName && (
          <p className={`font-normal ${layout.vsText}`}>
            {isMma ? 'vs' : '@'} <span className="font-semibold px-1">{isMma ? vsTeamNameRaw : vsTeamName}</span>
            {showTimer ? (
              <span className="mt-1 px-2 py-1  text-xs font-semibold text-timer-counter">
                {formatCountdown(msLeft)}
              </span>
            ) : (
              formatTimeWithDay(player.fantasyMatch.matchTimeUtc)
            )}
          </p>
        )}


        {variant === "list" && (
          <div className={layout.league}>
            <span className="inline-block border border-gray-300 text-gray-700 bg-white text-xs px-2 py-0.5 rounded mr-1">
              {player.marketLeaguage}
            </span>
            <span className="text-player-card-list-foreground-700 font-medium">
              {isMma ? homeNameRaw : homeName}
              {/* {GetInitials(homeName, false)} */}
            </span>
          </div>
        )}

        {variant === "list" && (
          <p className={layout.matchInfo}>
            {isMma ? vsTeamNameRaw && `vs ${vsTeamNameRaw} • ` : vsTeamName && `@ ${vsTeamName} • `}
            {formatTimeWithDay(player.fantasyMatch.matchTimeUtc)}
          </p>
        )}

        <div className={layout.points}>
          {variant === "list" &&
            (player?.oddDetails?.[0]?.dp3 ||
              player?.oddDetails?.[0]?.value) && (
              <div
                onClick={onModalOpen}
                className="cursor-pointer flex items-center gap-1.5"
              >
                {
                  <ProbabilityEmoji
                    odds={
                      Object.values(selectedOdd?.odds ?? {})?.[0]?.dp3 || selectedOdd?.value
                    }
                    variant="list"
                  />
                }
                <span className="text-player-card-list-foreground-700">
                  <span className="font-semibold"> {selectedOdd?.value ?? '-'}</span>{" "}
                  <span className="text-player-card-list-foreground-500">{player.marketName || ""}</span>
                </span>
              </div>
            )}

          {variant === "grid" && (
            <div className="flex px-2 items-center justify-center gap-1">
              <span className="text-2xl font-normal flex items-center gap-1 justify-center ">
                <Button onClick={handleOddChange} hidden={hideIfSingleOdd} className="h-6 w-6 rounded-[50%] text-white font-bold bg-AuthBg p-0"><ArrowRightLeft size={14} /></Button>
                {selectedOdd?.value ?? '-'}

              </span>
              <span className="text-sm text-start px-1 font-medium  ">
                {player.marketName || ""}
              </span>
            </div>
          )}
        </div>
      </div>
    );
  }
);
PlayerInfo.displayName = "PlayerInfo";


export default PlayerInfo;