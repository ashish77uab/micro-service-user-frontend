import { Loader2, Trophy } from "lucide-react";
import CustomModalDialog from "../../components/common/CustomModalDialog/CustomModalDialog";
import { useSelector } from "react-redux";
import { LineUpStatus } from "./LineUpStatus";


import { Star } from 'lucide-react';



export const LeaderboardModal = ({
  isOpen,
  onOpenChange,
  lineupDetails,
  payMode,
}) => {
  const { leaderBoardList, leaderBoardListLoading } = useSelector(
    (state) => state.matches
  );






  const RankStars = ({ rank = 0 }) => {

    return <span className="flex">{Array(rank).fill(0).map(() => <Star size={15} fill='#22C55E' stroke="transparent" />)}</span>
  }


  const modalContent = () => {
    if (leaderBoardListLoading) {
      return (
        <div className="flex justify-center items-center py-20 bg-card rounded-2xl">
          <Loader2 className="animate-spin text-secondary" size={32} />
        </div>
      );
    }

    if (!leaderBoardList || leaderBoardList?.result?.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-gray-to-white-500 bg-card rounded-2xl">
          <Trophy className="w-16 h-16 mb-4 text-gray-to-white-300" />
          <span className="text-lg font-medium">
            No leaderboard data available
          </span>
        </div>
      );
    }

    return (
      <div className="w-full bg-card rounded-2xl overflow-hidden shadow-lg">
        <div className="bg-secondary px-12 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-start gap-3">
              <div className="text-white">
                <div className="text-lg font-semibold mb-0.5">
                  {lineupDetails?.picks?.length || 0}-Pick Lineup
                </div>
                <div className="text-sm text-gray-to-white-600">
                  ${lineupDetails?.entryFeePaid || "0.00"} {payMode}
                </div>
              </div>
            </div>
            <div className="text-right">
              {/* <div
                className={`inline-block ${['won', 'early_won'].includes(lineupDetails?.status)
                  ? "bg-[#22C55E]"
                  : "bg-[#FF1E00]"
                  } text-white text-xs font-bold px-3 py-1 rounded mb-1`}
              >
                {lineupDetails?.status?.toUpperCase() || "Lost"}
              </div> */}

              <LineUpStatus status={lineupDetails?.status} />
              <div className="text-white text-xl font-bold">
                -${lineupDetails?.entryFeePaid || "0.00"}
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4">
          <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 px-4 py-3 border-b border-border">
            <div className="text-xs font-semibold text-gray-to-white-500 uppercase">
              Rank
            </div>
            <div className="text-xs text-left font-semibold text-gray-to-white-500 uppercase">
              Member Name
            </div>
            <div className="text-xs font-semibold text-gray-to-white-500 uppercase text-center">
              Picks
            </div>
          </div>

          <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
            {leaderBoardList?.result?.map((entry) => (
              <div
                key={entry.id}
                className="grid grid-cols-[1fr_1fr_1fr] gap-4 px-4 py-4 border-b border-border hover:bg-state-hovertransition-colors"
              >
                <div className="flex items-center ">
                  <span className="text-xl font-bold text-gray-to-white-700">
                    {entry?.currentRank ? entry.currentRank  : '--'}
                  </span>
                </div>

                <div className="flex flex-col justify-center min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-medium text-gray-to-white-900 truncate">
                      {entry.username}
                      <div><RankStars rank={entry?.star} /></div>
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-to-white-700">
                    <p>{entry?.points ?? 0} pts</p>
                    <p className="text-xs">

                      {entry.winCount ?? '--'} of {entry.pickCount} picks
                    </p>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <CustomModalDialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      modalBodyContent={modalContent()}
      hideCloseButton={false}
      classModalBackdrop="!bg-black/75 backdrop-blur-sm"
      classModalBase="!max-w-[650px] !w-full !mx-4 !bg-transparent !rounded-2xl !border !border-none  !p-0"
      classModalBody="!p-0"
      classCloseIcon="!w-3 !h-3 !text-gray-600"
      preventCloseOnOutsideClick={false}
    />
  );
};
