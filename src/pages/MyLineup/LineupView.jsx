import React, { useCallback, useState } from "react";
import {
  ChevronRight,
  MoveRight,
  MoveRightIcon,
  Settings,
  Star,
  Info
} from "lucide-react";
import CustomButton from "../../components/common/CustomButton/CustomButton";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LastElementInView } from "../../hooks/LastElementInView";
import { incrementLineupPage } from "../../redux/slices/matches.slice";
import { CustomProfilePage } from "../../components/common/CustomProfilePage/CustomProfilePage";
import { formatDateToISO, formatMonthDateYear } from "../../constants/utility";
import { LineupDetailsModal } from "./LineupDetailsModal";
import { LineUpStatus } from "./LineUpStatus";
import { getCorrectColor } from "./helpers";

export default function LineupView({
  activeTab,
  setActiveTab,
  lineups,
  statistics,
  isLoading,
}) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { getLineupConfigsHasMore, getLineupConfigsStatus } = useSelector(
    (state) => state.matches
  );
  const { userData } = useSelector((state) => state.auth);

  const handleLastElementInView = useCallback(
    (isVisible) => {
      if (
        isVisible &&
        getLineupConfigsHasMore &&
        getLineupConfigsStatus !== "loading"
      ) {
        dispatch(incrementLineupPage());
      }
    },
    [getLineupConfigsHasMore, getLineupConfigsStatus, dispatch]
  );
  const WalletAmount = userData?.wallets ? userData?.wallets[0].amount : 0;
  const handleSettinNavigate = () => {
    navigate("/profile");
  };
  return (
    <div className="min-h-screen p-4">
      <CustomProfilePage
        activeTab={activeTab}
        title="My Profile"
        handleSetActiveTab={setActiveTab}
        isLoading={isLoading}
        isShowTabs={true}
        tabsLable={[
          { value: "open", label: "Open" },
          { value: "past", label: "Past" },
        ]}
        sideBarChildren={
          <div className="flex flex-col gap-3 pb-5">
            <div className="flex items-start justify-between mb-3 lg:mb-5">
              <div>
                <h2 className="text-foreground font-medium text-base mb-1">
                  {userData?.username || "Stream DFS"}
                </h2>
                <p className="text-gray-500 text-sm">
                  Joined {formatDateToISO(userData?.createdAt)}
                </p>
              </div>
              <CustomButton
                onClick={handleSettinNavigate}
                className="p-1.5 hover:bg-accent rounded transition-colors"
                aria-label="Settings"
              >
                <Settings className="w-5 h-5 text-[#35C5CD]" />
              </CustomButton>
            </div>
            <div className="flex gap-3 bg-accent rounded-lg p-2 mb-3 lg:mb-5">
              <div className="flex-1 p-2">
                <div className="text-gray-to-white-900 font-bold text-xl lg:text-2xl mb-0.5">
                  $ {Number(WalletAmount).toFixed(2)}
                </div>
                <div className="text-gray-to-white-600 text-xs">Balance</div>
              </div>
              <div className="flex-1 p-2">
                <div className="text-gray-to-white-900 font-bold text-xl lg:text-2xl mb-0.5">
                  ${0}
                </div>
                <div className="text-gray-to-white-600 text-xs">Promo</div>
              </div>
            </div>

            <CustomButton className="w-full bg-[#4ECFD7] hover:bg-[#45B8BF] text-black  font-medium py-3 rounded-full text-sm transition-colors">
              Deposit
            </CustomButton>
          </div>
        }
      >
        {lineups[activeTab].length > 0 && statistics && activeTab == "past" && (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 max-w-full">
            <div className="bg-accent rounded-lg p-4 text-center">
              <div className="text-gray-to-white-900 font-bold text-2xl sm:text-3xl mb-1">
                {statistics?.totalWins || 0}
              </div>
              <div className="text-gray-to-white-600 text-xs sm:text-sm">
                Lineups Won
              </div>
            </div>
            <div className="bg-accent rounded-lg p-4 text-center">
              <div className="text-gray-to-white-600 text-2xl sm:text-3xl mb-1">
                ${Number(statistics?.totalAmountWon).toFixed(2) || 0}
              </div>
              <div className="text-gray-to-white-600 text-xs sm:text-sm">Amount Won</div>
            </div>
          </div>
        )}

        <div className="space-y-4 max-w-full max-h-[60vh] overflow-y-auto custom-scrollbar">
          {lineups[activeTab].length === 0 ? (
            <EmptyState
              activeTab={activeTab}
              getLineupConfigsStatus={getLineupConfigsStatus}
            />
          ) : (
            lineups[activeTab].map((lineup, index) => (
              <LastElementInView
                key={lineup.id || `player-${index}`}
                index={index}
                length={lineups[activeTab].length}
                isInView={handleLastElementInView}
                block={getLineupConfigsStatus === "loading"}
              >
                <LineupCard
                  activeTab={activeTab}
                  key={lineup.id}
                  lineup={lineup}
                />
              </LastElementInView>
            ))
          )}
          {getLineupConfigsStatus === "loading" && (
            <div className="w-full flex justify-center items-center py-8 col-span-full">
              <div className="flex space-x-2">
                <div
                  className="w-3 h-3 bg-[#35C5CD] rounded-full animate-bounce"
                  style={{ animationDelay: "0ms" }}
                />
                <div
                  className="w-3 h-3 bg-[#35C5CD] rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                />
                <div
                  className="w-3 h-3 bg-[#35C5CD] rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                />
              </div>
            </div>
          )}
        </div>
      </CustomProfilePage>
    </div>
  );
}

function EmptyState({ activeTab, getLineupConfigsStatus }) {
  const navigate = useNavigate();
  const handleNavigation = () => {
    navigate("/");
  };
  if (getLineupConfigsStatus == "loading") return;
  return (
    <div className="flex justify-center items-center py-12 sm:py-16">
      <div className="flex flex-col justify-center items-center gap-y-3 text-center px-4">
        <img
          src="/assets/images/png/file.png"
          alt="No lineups"
          width={80}
          height={80}
          className="w-16 h-16 sm:w-20 sm:h-20"
        />
        <p className="text-lg sm:text-xl font-semibold text-foreground">
          No {activeTab} lineups
        </p>
        <p className="text-sm sm:text-base font-medium text-gray-to-white-600">
          Your {activeTab} lineups will appear here.
        </p>
        <p className="text-sm sm:text-base font-medium text-gray-to-white-600">
          Start a new lineup below!
        </p>
        <CustomButton
          onClick={handleNavigation}
          className="mt-2 text-foreground font-medium px-6 py-2.5 cursor-pointer bg-secondary hover:bg-[#45B8BF] rounded-full transition-colors"
        >
          Start a Lineup
        </CustomButton>
      </div>
    </div>
  );
}

function LineupCard({ lineup, activeTab }) {
  const [lineUpId, setLineUpId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cleanPlayers = Array.isArray(lineup?.players)
    ? lineup.players.filter((p) => p && String(p).trim() !== "")
    : [];
  const handleCloseModals = () => {
    setLineUpId(null);
  };



  const isEarlyPaidEnabled = lineup?.isEarlyPaidEnabled;
  const earlyPayoutAmount = lineup?.earlyPayoutAmount ?? 0;







  return (
    <div className="gap-2">
      <span className="p-1">{formatMonthDateYear(lineup?.eventTime)}</span>
      <div
        className="bg-lineup-card cursor-pointer rounded-xl p-4 sm:p-5 relative"
        onClick={() => {
          setLineUpId(lineup.id);
          setIsModalOpen(true);
        }}
      >
        {activeTab === "past" && (
          <div className="absolute top-4 right-4 sm:bottom-5 sm:top-auto sm:right-5 flex items-center gap-1.5  px-3 py-1.5 ">
            <LineUpStatus status={lineup?.status} />
          </div>
        )}

        <div className="mb-4 pr-16 sm:pr-0 ">
          <div className="flex  items-center justify-between gap-2 mb-1 flex-wrap">
            <div className="flex gap-2">
              <span className="text-gray-to-white-900 font-bold text-base sm:text-lg">
                {lineup.type}
              </span>
              {activeTab === "past" && (
                <span
                  className={`${activeTab === "past"
                    ? (['won', 'early_won'].includes(lineup?.status))
                      ? "text-secondary"
                      : "text-red-500"
                    : "text-gray-to-white-900"
                    } font-semibold text-base sm:text-lg`}
                >
                  $
                  {lineup?.status === 'early_won' ? lineup?.earlyPayoutAmount : lineup?.status === "won"
                    ? Number(lineup.payoutAmount || 0).toFixed(2)
                    : Number(lineup.entry || 0).toFixed(2)}
                </span>
              )}
            </div>
            <div className="cursor-pointer">
              <ChevronRight color="var(--color-foreground)" />
            </div>
          </div>
          <div className="text-gray-to-white-900 text-sm font-medium mb-1">
            ${lineup.entry.toFixed(2)} {lineup.contest}
          </div>
          <div className="text-gray-to-white-700  text-xs sm:text-sm">
            {cleanPlayers.length > 0 ? cleanPlayers.join(", ") : null}
          </div>
        </div>
        <hr className="text-gray-to-white-300" />
        <div className="flex pt-2 items-center ">


          <div className="flex-1 flex">


            {lineup.playerImages.map((img, idx) => {
              const pcik = lineup?.picks?.[idx];
              const isCorrect = pcik?.isCorrect;
              const showBorder = activeTab === "past";

              return (
                <div
                  key={idx}
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full shadow-sm overflow-hidden -ml-2 first:ml-0 bg-white
                ${showBorder ? "border-2" : ""}
                ${showBorder ? getCorrectColor(isCorrect).borderColor : ""}
                `}
                >
                  <img
                    src={img || "/assets/images/png/jersey.png"}
                    alt={img ? `Player ${idx + 1}` : "Player placeholder"}
                    className="w-full h-full object-cover"
                  />
                </div>
              );
            })}
          </div>
          <div>{(activeTab !== 'past' && isEarlyPaidEnabled) && <p>
            Early Payout available : <span className="text-green-400 font-semibold text-lg">$ {earlyPayoutAmount}</span>
          </p>}
          </div>

        </div>
        {isModalOpen && (
          <LineupDetailsModal
            activeTab={activeTab}
            isOpen={isModalOpen}
            onOpenChange={setIsModalOpen}
            lineUpId={lineUpId}
            handleCloseModals={handleCloseModals}
          />
        )}
      </div>
    </div>
  );
}
