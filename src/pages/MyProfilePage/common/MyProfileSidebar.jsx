import React, { useCallback, useEffect, useState } from "react";
import CustomButton from "../../../components/common/CustomButton/CustomButton";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Pencil,
  Trophy,
  Upload,
  User,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { formatDateToISO } from "../../../constants/utility";
import { AutoAcceptToggle } from "../../home/Matches/rightMatches/SelectedPickCard";
import { updateProfile } from "../../../redux/thunk/auth.thunk";
import { ShareProfileModal } from "./ShareProfile";
import CustomTooltip from "../../../components/common/CustomTooltip/CustomTooltip";
import { CustomToggle } from "../../../components/common/CustomToggle/CustomToggle";

export const MyProfileSidebar = ({
  myProfileStats,
  // myProfileStatsLoading,
  isPublicProfile,
  encodedId
}) => {
  const [autoAccept, setAutoAccept] = useState(isPublicProfile);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.auth);

  const handleToggleAutoAccept = useCallback(() => {
    const nextValue = !autoAccept;
    setAutoAccept(nextValue);
    dispatch(updateProfile({ isPublicProfile: nextValue }));
  }, [autoAccept, dispatch]);

  useEffect(() => {
    setAutoAccept(isPublicProfile);
  }, [isPublicProfile]);

  return (
    <div className="space-y-4">
      <div className="border border-border rounded-lg p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex  items-center gap-3">
            <div className="relative">
              {userData?.imageUrl ? <img
                src={userData?.imageUrl}
                alt="Profile avatar"
                className="h-[60px] w-[60px] rounded-full border-2 p-1 border-secondary object-cover"
              /> : <User className="h-[60px] w-[60px] rounded-full border-2 p-1 border-secondary object-cover" />}
            </div>
            <div>
              <h3 className="font-semibold text-lg">
                {userData?.username || "Stream DFS"}
              </h3>
              <p className="text-sm text-gray-to-white-600">
                Joined {formatDateToISO(userData?.createdAt)}
              </p>
            </div>
          </div>
          {
            !encodedId &&
            <CustomTooltip content={'share profile'}>

              <CustomButton
                onClick={() => setIsShareModalOpen(true)}
                className="lg:!min-w-6 lg:!min-h-6   !p-0 current-pointer bg-foreground text-background rounded flex items-center justify-center text-xl"
              >
                <Upload size={20} />
              </CustomButton>
            </CustomTooltip>
          }

        </div>
        <div className="mt-4 pt-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-to-white-600">Public Profile</p>
              <p className="text-xs text-gray-to-white-500">
                Your profile is visible to the public
              </p>
            </div>
            {
              !encodedId && (
                <div className="">
                  <CustomToggle
                    autoAccept={autoAccept}
                    onToggle={handleToggleAutoAccept}
                  />
                </div>
              )
            }

          </div>
        </div>
      </div>
      <ShareProfileModal
        isPublicProfile={isPublicProfile}
        isOpen={isShareModalOpen}
        onOpenChange={setIsShareModalOpen}
        userData={userData}
        stats={myProfileStats?.statistics}
        handleToggleAutoAccept={handleToggleAutoAccept}
      />
    </div>
  );
};

export const StatsContent = ({ myProfileStats, myProfileStatsLoading }) => {
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const statistics = myProfileStats?.statistics || myProfileStats?.dashboardStats?.statistics || {};
  const topWonPlayers = myProfileStats?.topWonPlayers || myProfileStats?.dashboardStats?.topWonPlayers || [];
  const topLeaguesWon = myProfileStats?.topLeaguesWon || myProfileStats?.dashboardStats?.topLeaguesWon || [];
  const favouritePlayers = myProfileStats?.favouritePlayers || myProfileStats?.dashboardStats?.favouritePlayers || [];

  const PLAYERS_PER_PAGE = 4;
  const totalPages = Math.ceil(favouritePlayers?.length / PLAYERS_PER_PAGE);
  const canGoPrev = currentPlayerIndex > 0;
  const canGoNext = currentPlayerIndex < totalPages - 1;

  const handlePrevPlayer = () => {
    if (canGoPrev) {
      setCurrentPlayerIndex((prev) => prev - 1);
    }
  };

  const handleNextPlayer = () => {
    if (canGoNext) {
      setCurrentPlayerIndex((prev) => prev + 1);
    }
  };

  const visiblePlayers = favouritePlayers?.slice(
    currentPlayerIndex * PLAYERS_PER_PAGE,
    (currentPlayerIndex + 1) * PLAYERS_PER_PAGE
  );

  const stats = [
    {
      icon: Trophy,
      value: statistics.totalWins || "0",
      label: "Wins",
    },
    {
      icon: DollarSign,
      value: `$${statistics.totalWonAmount?.toFixed(2) || "0.00"}`,
      label: "Total Won",
    },
    {
      icon: Award,
      value: `$${statistics.maxWonAmount?.toFixed(2) || "0.00"}`,
      label: "Top Win",
    },
  ];

  if (myProfileStatsLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-4 border-[#4ECFD7] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-muted rounded-lg p-6">
              <div className="flex justify-start mb-2">
                <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center">
                  <Icon size={20} className="text-gray-to-white-600" />
                </div>
              </div>
              <div className="text-start">
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-gray-to-white-600">{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Top winning players</h3>
        {topWonPlayers.length > 0 ? (
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm text-gray-to-white-600 mb-2 px-2">
              <span>Player</span>
              <span>Wins</span>
            </div>
            {topWonPlayers.map((player, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-card border border-border rounded-lg p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={
                        player.players?.image ||
                        "/assets/images/png/userPic.png"
                      }
                      alt={player.players?.name || "Player"}
                      className="h-[40px] w-[40px] rounded-full border-2 p-1 border-secondary object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium">
                      {player.players?.name || "Unknown Player"}
                    </span>
                    <span className="text-xs text-gray-500">
                      {player.players?.team_name || ""} -{" "}
                      {player.players?.position || ""}
                    </span>
                  </div>
                </div>
                <span className="text-[#4ECFD7] font-semibold">
                  {player.winCount || "0"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No winning players yet
          </div>
        )}
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Favorite players</h3>
          {favouritePlayers.length > PLAYERS_PER_PAGE && (
            <div className="text-sm text-gray-500">
              {currentPlayerIndex + 1} / {totalPages}
            </div>
          )}
        </div>

        {favouritePlayers.length > 0 ? (
          <div className="relative">
            {favouritePlayers.length > PLAYERS_PER_PAGE && (
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-10 -mx-4">
                <CustomButton
                  onClick={handlePrevPlayer}
                  disabled={!canGoPrev}
                  className={`pointer-events-auto !min-w-5 !min-h-5 p-4 !rounded-full flex items-center justify-center transition-all shadow-lg ${canGoPrev
                    ? "bg-white hover:bg-gray-100 text-gray-700 cursor-pointer"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed opacity-50"
                    }`}
                  aria-label="Previous players"
                >
                  <ChevronLeft size={24} />
                </CustomButton>

                <CustomButton
                  onClick={handleNextPlayer}
                  disabled={!canGoNext}
                  className={`pointer-events-auto !min-w-5 !min-h-5 p-4 !rounded-full flex items-center justify-center transition-all shadow-lg ${canGoNext
                    ? "bg-white hover:bg-gray-100 text-gray-700 cursor-pointer"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed opacity-50"
                    }`}
                  aria-label="Next players"
                >
                  <ChevronRight size={24} />
                </CustomButton>
              </div>
            )}

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-300">
              {visiblePlayers.map((player, index) => (
                <div
                  key={`${currentPlayerIndex}-${index}`}
                  className="bg-gray-200 rounded-lg p-4 text-center animate-fadeIn"
                >
                  <div className="flex justify-center mb-3">
                    <div className="w-16 h-16 bg-gray-300 rounded-full overflow-hidden flex items-center justify-center">
                      <img
                        src={
                          player.players?.image ||
                          "/assets/images/png/product.png"
                        }
                        alt={player.players?.name || "Player"}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <h4 className="text-[#4ECFD7] font-semibold mb-1">
                    {player.players?.name || "Unknown"}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {player.pickCount || "0"} picks
                  </p>
                  <p className="text-xs text-gray-400">
                    {player.players?.team_name || ""}
                  </p>
                </div>
              ))}
            </div>

            {favouritePlayers.length > PLAYERS_PER_PAGE && (
              <div className="flex justify-center gap-2 mt-4">
                {Array.from({ length: totalPages }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPlayerIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${index === currentPlayerIndex
                      ? "bg-[#4ECFD7] w-6"
                      : "bg-gray-300 hover:bg-gray-400"
                      }`}
                    aria-label={`Go to page ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No favorite players yet
          </div>
        )}
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Top winning leagues</h3>
        {topLeaguesWon.length > 0 ? (
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm text-gray-to-white-600 mb-2 px-2">
              <span>League</span>
              <span>Lineups</span>
            </div>
            {topLeaguesWon.map((league, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-card border border-border rounded-lg p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="font-medium">
                    {league.leagueName || "Unknown League"}
                  </span>
                </div>
                <span className="text-[#4ECFD7] font-semibold">
                  {league.lineupCount || "0"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No league data yet
          </div>
        )}
      </div>
    </div>
  );
};
