import { ArrowUp, ArrowDown } from "lucide-react";
import { usePickResult } from "./hooks/usePickResult";
import PlayerAvatar from "./PlayerAvatar";
import { formatMonthDateYearWithTime, GetInitials } from "../../constants/utility";
import PickProgressBar from "./PickProgressBar";

const PickCard = ({ pick, compact = false, lineupStatus, liveScores = [] }) => {
  const {
    selection,
    scores,
    passValue,
    isWin,
    isCorrect,
    progressPercentage,
    status,
  } = usePickResult(pick, lineupStatus, liveScores);


  const livePlayerScore = Array.isArray(liveScores)
    ? liveScores.find(
      (score) =>
        String(score.playerId) === String(pick?.playerId) &&
        String(score.matchId) === String(pick?.matchId) &&
        String(score.marketId) === String(pick?.fantasyMarket?.marketId)
    )
    : null;
  const displayScore = lineupStatus === 'pending' && livePlayerScore?.score ? livePlayerScore?.score : scores;
  const isLive = lineupStatus === 'pending' && livePlayerScore;
  return (
    <div
      className={`rounded-xl border border-border bg-card ${compact ? "p-2 " : "p-4 "
        }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-2">
          <PlayerAvatar
            
            image={pick?.players?.image}
            name={pick?.players?.name}
            isCorrect={isCorrect}
            size={compact ? "sm" : "md"}
            lineupStatus={lineupStatus}
          />

          <div>
            <div className="font-semibold text-foreground text-sm">
              {pick?.players?.name}
              <span className="text-gray-to-white-400 ml-1 text-xs">
                {pick?.players?.position}
              </span>
              {/* <p className="text-[12px] text-gray-600  w-full overflow-hidden">
                {pick?.playerOdds?.marketName}
              </p> */}
            </div>
            <div className="text-xs text-gray-to-white-600 flex items-center">
              <span className="inline-block border border-gray-300 text-gray-700 bg-white text-xs px-1 py-0.5 rounded mr-1">
                {pick?.playerOdds?.fantasyLeague?.name}
              </span>
              <span
                className={`${pick?.players?.team_name === pick?.playerOdds?.homeTeamName
                  ? "font-bold text-foreground"
                  : "text-gray-500"
                  }`}
              >
                {GetInitials(pick?.playerOdds?.homeTeamName)}
              </span>
              <span className="px-1">@ </span>
              <span
                className={`${pick?.players?.team_name === pick?.playerOdds?.awayTeamName
                  ? "font-bold text-foreground"
                  : "text-gray-500"
                  }`}
              >
                {GetInitials(pick?.playerOdds?.awayTeamName)} 
              </span>

            </div>
            <span className="text-[11px] font-bold text-gray-to-white-900 whitespace-normal break-words">
              {formatMonthDateYearWithTime(pick?.playerOdds?.matchTimeUtc)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1 bg-sub-accent p-1.5 rounded ">
          <div className="flex gap-2 flex-row justify-center ">
            {isWin ? <ArrowUp className="text-gray-to-white-700" size={14} /> : <ArrowDown className="text-gray-to-white-700" size={14} />}
            <span className="font-bold text-gray-to-white-700 text-sm">{passValue}</span>
          </div>

          <span className="text-[11px] text-gray-to-white-700  max-w-[12em]">
            {pick?.playerOdds?.marketName}
          </span>
        </div>
      </div>

      <PickProgressBar
        progress={progressPercentage}
        isCorrect={isCorrect}
        scores={displayScore}
        showLabel={!compact}
        selection={selection}
        isLive={isLive}
        status={status}
      />
    </div>
  );
};

export default PickCard;
