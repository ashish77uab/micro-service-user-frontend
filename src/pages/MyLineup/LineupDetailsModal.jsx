import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Download,
  FileText,
  Loader2,
  Upload,
} from "lucide-react";
import CustomModalDialog from "../../components/common/CustomModalDialog/CustomModalDialog";
import StreamDfs from "../../../public/assets/images/svg/StreamDfs.svg";
import CustomButton from "../../components/common/CustomButton/CustomButton";
import useLineupDetail from "./hooks/useLineupDetail";
import { useEffect, useMemo, useState } from "react";
import { getLeaderBoardList, getLineupDetail } from "../../redux/thunk/matches.thunks";
import { formatDateWithTime } from "../../constants/utility";
import PickCard from "./PickCard";
import { LeaderboardModal } from "./LeaderboardModal";
import useSocket from "../../socket/hooks/useMySocket";
import { SOCKET_EVENTS, SOCKET_URLS } from "../../socket/config";
import { getAccessToken } from "../../network/storageUtils";
import PulsatingEffect from "../../assets/icons/components/PulsatingEffect";
import { LineUpStatus } from "./LineUpStatus";
import ConfirmationModal from "../../components/common/ConfirmationModal/ConfirmationModal";
const { VITE_APP_SOCKET_URL } = import.meta.env;

const ExportSafeWrapper = ({ children }) => {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        color: "#111827",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      {children}
    </div>
  );
};

export const LineupDetailsModal = ({
  isOpen,
  handleCloseModals,
  onOpenChange,
  lineUpId,
  activeTab
}) => {
  const [openLeaderDashboard, setOpenLeaderDashboard] = useState(false);
  const [liveScores, setLiveScores] = useState({});
  const token = getAccessToken();
  const {
    lineupDetails,
    totalPages,
    payMode,
    currentPage,
    handleNext,
    handlePrevious,
    setShowDetails,
    showDetails,
    siteDetails,
    currentPagePicks,
    saving,
    handleSave,
    shareRef,
    handleShareClick,
    menuButtonRef,
    setShowShareModal,
    showMenu,
    showShareModal,
    setShowMenu,
    dispatch,
    lineupDetailsLoading,
    getWinAmount,
    isPendingSettalement,
    getTeamAbbreviation,
    handleEarlyPayout,
    earlyPayoutEnableSubmitting,
    leaderBoardList
  } = useLineupDetail();




  const [confirmOpen, setConfirmOpen] = useState(false);





  const STATUS_LABELS = {
    not_started: "Not Started",
    live: <PulsatingEffect label="Live" className='ml-4' size="sm" />,
    completed: "Completed",
  };

  function GetStatus(status) {
    if (!status) return "";
    return STATUS_LABELS[status] ?? status;
  }


  useEffect(() => {
    if (lineUpId) {
      dispatch(getLineupDetail(lineUpId));
    }
  }, [lineUpId, dispatch]);


  useEffect(() => {
    if (!lineUpId) return
    dispatch(getLeaderBoardList(lineUpId));
  }, [lineUpId, dispatch]);


  const handleLiveScoreData = (data) => {
    if (data?.scores && Array.isArray(data.scores)) {
      const matchId = String(data.matchId);
      setLiveScores((prev) => ({
        ...prev,
        [matchId]: data.scores,
      }));
    }
  };

  const matchIds = useMemo(() => {
    if (!lineupDetails?.picks) return "";
    return [
      ...new Set(
        lineupDetails.picks.map((p) => String(p.matchId).trim()).filter(Boolean)
      ),
    ].join(",");
  }, [lineupDetails?.picks]);
  const shouldConnectSocket = isOpen && matchIds && lineupDetails?.status === "pending";

  useSocket(
    `${VITE_APP_SOCKET_URL}${SOCKET_URLS.live}`,
    SOCKET_EVENTS.SCORE,
    handleLiveScoreData,
    shouldConnectSocket ? { matchIds } : null,
    token
  );
  useEffect(() => {
    if (!isOpen) {
      setLiveScores({});
    }
  }, [isOpen]);

  const shareLineupContent = (
    <div
      ref={shareRef}
      className="w-full bg-card rounded-2xl shadow-2xl"
      style={{ overflow: "visible" }}
    >
      {" "}
      <ExportSafeWrapper>
        <div className="bg-card">
          <div className="px-6 pt-6 pb-4 border-b border-border">
            <div className="text-center text-gray-to-white-900 text-lg font-semibold">
              Share Lineup
            </div>
          </div>

          <div className="px-6 py-6">
            <div className="bg-card rounded-xl p-4 mb-4 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12   rounded-xl flex items-center justify-center">
                  <img
                    className="w-12 h-12 object-contain"
                    src={siteDetails?.logo || StreamDfs}
                    alt="brand"
                  // crossOrigin="anonymous"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-gray-to-white-900 text-base font-bold">
                      {lineupDetails?.picks?.length || 0}-Pick
                    </span>
                    <span className={`${['won', 'early_won'].includes(lineupDetails?.status)
                      ? "text-[#22C55E]"
                      : "text-[#FF1E00]"
                      } font-semibold`}>
                      $
                      {lineupDetails?.winningAmount ||
                        lineupDetails?.payoutAmount}
                    </span>

                  </div>

                  <div className="text-sm text-gray-to-white-600">
                    <span className="text-gray-to-white-900 font-semibold">
                      ${lineupDetails?.entryFeePaid}
                    </span>{" "}
                    {payMode}

                  </div>
                </div>

                <LineUpStatus status={lineupDetails?.status} />
              </div>
              <div className=" space-y-2 max-h-[40rem] overflow-y-auto">
                {currentPagePicks &&
                  currentPagePicks.map((pick) => {
                    const { leagueId, matchId, leagueName, homeTeam, awayTeam, players, status } = pick ?? {};
                    const pickLiveScores = liveScores[String(matchId)] || [];


                    const hTeam = getTeamAbbreviation(leagueName, homeTeam)
                    const vTeam = getTeamAbbreviation(leagueName, awayTeam)



                    return (
                      <div key={`${leagueId}-${matchId}`} className="bg-accent text-foreground rounded-xl border border-border p-1.5 space-y-1">

                        <div className="flex gap-4 items-center justify-between px-1">
                          <div className="flex gap-4 items-center">
                            <span className="px-2 py-[0.1rem] bg-gray-300 text-black font-medium rounded-sm border border-border">
                              {leagueName}
                            </span>
                            <span className="text-gray-to-white-700 flex items-center gap-1">
                              {hTeam} <p className="text-sm block text-gray-400">
                                vs
                              </p>
                              {vTeam}
                            </span>
                          </div>
                          <span className="text-md">
                            {GetStatus(status)}
                          </span>
                        </div>
                        <div className="space-y-1">
                          {players?.map((player) => <PickCard
                            key={player?.id}
                            pick={player}
                            lineupStatus={lineupDetails?.status}
                            liveScores={pickLiveScores}
                          />)}

                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-gray-to-white-600 text-sm mb-2">
              <img
                src={siteDetails?.logo || StreamDfs}
                alt="brand"
                className="w-6 h-6"
              />
              <span className="font-semibold text-gray-to-white-900">
                {siteDetails?.name || "STREAMDFS"}
              </span>
            </div>

            <div className="text-center text-gray-to-white-500 text-xs mb-4">
              {formatDateWithTime(lineupDetails?.createdAt)}
            </div>

            <CustomButton
              onClick={handleSave}
              disabled={saving}
              className="w-full bg-[#35C5CD] text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl"
              classChildren="!flex-row items-center gap-2"
            >
              <Download size={20} />
              <span>{saving ? "Saving..." : "Save"}</span>
            </CustomButton>
          </div>
        </div>
      </ExportSafeWrapper>
    </div>
  );

  const modalContent = () => {
    if (lineupDetailsLoading) {
      return (
        <div className="w-full bg-card min-h-[500px] flex justify-center items-center rounded-2xl overflow-hidden shadow-2xl relative p-2">
          <Loader2 className="animate-spin text-primary" size={24} />
        </div>
      );
    }

    if (
      !lineupDetails ||
      !lineupDetails.picks ||
      lineupDetails.picks.length === 0
    ) {
      return (
        <div className="flex flex-col items-center justify-center py-10 text-gray-500 bg-card">
          <span className="text-lg font-medium">No lineup found</span>
        </div>
      );
    }
    return (
      <div className="w-full bg-card  rounded-2xl overflow-hidden shadow-2xl relative p-2">
        <div className="px-6 py-6 flex flex-col pt-6 pb-5">
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-start gap-3 flex-1">
              <div className="w-16 h-16  rounded-xl flex items-center justify-center flex-shrink-0">
                <img
                  className={`${siteDetails?.logo
                    ? "w-[3.5rem] h-[3.5rem]"
                    : "w-[12.313rem] h-auto"
                    } max-md:w-34rem] max-md:h-[3rem] cursor-pointer`}
                  src={siteDetails?.logo || StreamDfs}
                  alt="brand"
                  width={100}
                  height={100}
                  fetchPriority="high"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-gray-to-white-900 text-base font-semibold whitespace-nowrap">
                    {lineupDetails?.picks?.length || 0}-Pick {payMode}
                  </span>
                  <LineUpStatus status={lineupDetails?.status} />

                </div>

                <div className="text-sm text-gray-to-white-600">
                  <span className=" font-semibold">
                    ${lineupDetails?.entryFeePaid}
                  </span>{" "}
                  <span>
                    {['won', 'pending', 'early_won'].includes(lineupDetails?.status) ? "to win" : "to pay"}{" "}
                  </span>
                  <span
                    className={`font-semibold  ${['won', 'early_won'].includes(lineupDetails?.status) ? "text-[#22C55E]" : ""
                      }`}
                  >
                    $
                    {['won', 'early_won'].includes(lineupDetails?.status)
                      ? Number(lineupDetails?.payoutAmount).toFixed(2)
                      : getWinAmount(lineupDetails?.entryFeePaid)?.amount}
                  </span>
                </div>

                {(leaderBoardList?.result?.length > 0) && (
                  <span
                    onClick={() => setOpenLeaderDashboard(true)}
                    className="text-[#35C5CD] cursor-pointer text-sm font-bold"
                  >
                    Leader Board
                  </span>
                )}
                {isPendingSettalement &&
                  lineupDetails?.status === "pending" && (
                    <span className="text-[#22C55E] font-semibold text-sm">
                      Settlement in progress...
                    </span>
                  )}
              </div>
            </div>

            <div className="flex items-center -mr-2 relative">
              <div className="flex items-center gap-1 ml-auto">
                <CustomButton
                  onClick={() => setShowShareModal(true)}
                  className="!w-9 !h-9 !p-0 !min-w-0 flex items-center justify-center hover:bg-state-hover rounded-lg"
                  classChildren="!min-w-0 !p-0"
                >
                  <Upload className="w-5 h-5 text-gray-to-white-700" />
                </CustomButton>

                <CustomButton
                  ref={menuButtonRef}
                  onClick={() => setShowMenu(!showMenu)}
                  className="!w-9 !h-9 !p-0 !min-w-0 flex items-center justify-center hover:bg-state-hover rounded-lg"
                  classChildren="!min-w-0 !p-0"
                >
                  <MoreVertical className="w-5 h-5 text-gray-to-white-700" />
                </CustomButton>
              </div>

              {showMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowMenu(false)}
                  />
                  <div className="absolute top-12 right-0 z-50 w-56 bg-muted rounded-xl shadow-2xl border border-border overflow-hidden">
                    <div className="py-2">
                      <CustomButton
                        onClick={handleShareClick}
                        className="w-full px-4 py-3 text-left hover:bg-state-hover transition-colors flex items-center gap-3 justify-start"
                        classChildren="!flex-row "
                      >
                        <Upload className="w-5 h-5 text-gray-to-white-700" />
                        <span className="text-gray-to-white-900 font-medium">
                          Share lineup
                        </span>
                      </CustomButton>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
          {lineupDetails?.status !== "pending" && (
            <div className="flex items-center gap-3 w-full">
              <div className="flex-1 h-px bg-border" />
              <CustomButton
                onClick={() => setShowDetails(!showDetails)}
                buttonType="textBtn"
                className="!p-0 !min-h-[unset]"
                classChildren="!flex-row items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded-full bg-white"
              >
                <span className="text-sm text-gray-600 whitespace-nowrap">
                  {showDetails ? "Hide details" : "Show details"}
                </span>
                <ChevronDown
                  size={14}
                  strokeWidth={2}
                  className={`text-gray-600 transition-transform duration-200 ${showDetails ? "rotate-180" : ""
                    }`}
                />
              </CustomButton>
              <div className="flex-1 h-px bg-border" />
            </div>
          )}
        </div>

        {showDetails && lineupDetails?.status !== "pending" && (
          <div className="px-6 pb-5 space-y-5">
            <div
              className={`grid ${lineupDetails?.status !== "pending"
                ? "grid-cols-2"
                : "grid-cols-"
                }  gap-4`}
            >
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="text-gray-900 text-[32px] font-bold items-center leading-none mb-2">
                  {lineupDetails?.status === "lost"
                    ? getWinAmount(lineupDetails?.entryFeePaid)?.multiplier
                    : Number(lineupDetails?.multiplier).toFixed(2)}
                  <span>x</span>
                </div>
                <div className="text-gray-600 text-xs font-medium">
                  Multiplier
                </div>
              </div>
              {lineupDetails?.status !== "pending" && (
                <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                  <div className="text-[#22C55E] text-[32px] font-bold leading-none mb-2">
                    $
                    {lineupDetails?.status === "lost"
                      ? getWinAmount(lineupDetails?.entryFeePaid)?.amount
                      : Number(lineupDetails?.payoutAmount).toFixed(2)}
                  </div>
                  <div className="text-gray-600 text-xs font-medium">
                    To win
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-1">
              <div className="text-gray-to-white-600 text-sm ">
                {formatDateWithTime(lineupDetails?.createdAt)}
              </div>
              <div className="flex items-start gap-2 text-gray-to-white-600 text-xs">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5"></span>
                <span className="flex-1">
                  Learn more about lineups with restricted payouts
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="px-6 pb-6 space-y-2 max-h-[40rem] overflow-y-auto">
          {currentPagePicks &&
            currentPagePicks.map((pick, index) => {
              const { leagueId, matchId, leagueName, homeTeam, awayTeam, status, players } = pick ?? {};
              const pickLiveScores = liveScores[String(matchId)] || [];


              const hTeam = getTeamAbbreviation(leagueName, homeTeam)
              const vTeam = getTeamAbbreviation(leagueName, awayTeam)



              return (
                <div key={`${leagueId}-${matchId}`} className="bg-accent rounded-xl border border-border p-1.5 space-y-1">
                  <div className="flex gap-4 items-center justify-between px-1">
                    <div className="flex gap-4 items-center">
                      <span className="px-2 py-[0.1rem] bg-gray-300 text-black font-medium rounded-sm border border-border">
                        {leagueName}
                      </span>
                      <span className="text-gray-to-white-700 text-md flex items-center gap-1">
                        {hTeam} <p className="text-sm block text-gray-400">
                          vs
                        </p>
                        {vTeam}
                      </span>
                    </div>
                    <span className="text-sm">
                      {GetStatus(status)}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {players?.map((player) => <PickCard
                      key={player?.id}
                      pick={player}
                      lineupStatus={lineupDetails?.status}
                      liveScores={pickLiveScores}
                    />)}
                  </div>
                </div>
              );
            })}


          {(activeTab !== 'past' && lineupDetails?.isEarlyPaidEnabled) && <CustomButton
            isLoading={earlyPayoutEnableSubmitting}
            onClick={() => setConfirmOpen(true)}
            className="w-full bg-[#35C5CD] text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl"
            classChildren="!flex-row items-center gap-2"
          >
            Early Payout : <span className="text-yellow-200 font-semibold text-lg">$ {lineupDetails?.earlyPayoutAmount}</span>
          </CustomButton>}
        </div>
      </div>
    );
  };





  return (
    <>
      <CustomModalDialog
        isOpen={isOpen}
        onOpenChange={(open) => {
          onOpenChange?.(open);
          if (!open) {
            handleCloseModals();
          }
        }}
        modalBodyContent={modalContent()}
        hideCloseButton={false}
        classModalBackdrop="!bg-black/60 backdrop-blur-sm"
        classModalBase="!max-w-[550px] !border !border-none !rounded-lg !bg-transparent !p-0 !m-0 !mx-4"
        classModalBody="!p-0 !overflow-visible"
        classCloseIcon="!w-3 !h-3 !text-gray-400"
        preventCloseOnOutsideClick={true}
        classCloseBtn="top-2 z-60 right-2"
      />

      <CustomModalDialog
        isOpen={showShareModal}
        onOpenChange={setShowShareModal}
        modalBodyContent={shareLineupContent}
        hideCloseButton={false}
        classModalBackdrop="!bg-black/60 backdrop-blur-sm"
        classModalBase="!max-w-[550px] !border !border-none !rounded-lg !bg-transparent !p-0 !m-0 !mx-4"
        classModalBody="!p-0 !overflow-visible"
        classCloseIcon="!w-3 !h-3 !text-gray-400"
        preventCloseOnOutsideClick={true}
      />

      <ConfirmationModal
        isOpen={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Proceed for Early payout"
        message="This action cannot be undone. Do you want to continue?"
        confirmText="Submit"
        cancelText="Cancel"
        onConfirm={handleEarlyPayout}
      />

      {openLeaderDashboard && (
        <LeaderboardModal
          isOpen={openLeaderDashboard}
          onOpenChange={setOpenLeaderDashboard}
          lineupDetails={lineupDetails}
          payMode={payMode}
          lineUpId={lineUpId}
        />
      )}
    </>
  );
};
