import { createSlice } from "@reduxjs/toolkit";
import {
  createLineupConfiguration,
  getLeaderBoardList,
  getLineupConfig,
  getLineupConfigurations,
  getLineupDetail,
  getLineupsPostStructure,
  getPickempayout,
  matchPlayerById,
  matchPlayers,
} from "../thunk/matches.thunks";
import { enableEarlyPayoutThunk } from "../thunk/fantasy.thunk";

const initialState = {
  matches: [],
  playersFlat: [],
  searchQuery: "",
  status: "idle",
  error: null,
  selectedMatches: [],
  page: 1,
  hasMore: true,
  totalPages: 1,
  totalCount: 0,
  currentMarketId: null,
  lineupConfigurationLoading: false,
  lineupConfigurationError: null,
  lineupConfiguration: [],
  pickemPayouts: [],
  pickemPayoutsLoading: false,
  PickempayoutsError: null,
  createLineupConfig: null,
  createLineupConfigLoading: false,
  createLineupConfigError: null,
  getLineupConfigs: null,
  getLineupConfigsStatus: false,
  getLineupConfigsError: null,
  getLineupConfigsPage: 1,
  getLineupConfigsHasMore: true,
  getLineupConfigsTotalPages: 1,
  getLineupConfigsTotalCount: 0,
  playerId: null,
  currentPlayerIndex: null,
  playerDetails: [],
  selectedleagueId: null,
  getAllPlayers: [],
  selectedPlayerIdAndMatchId: null,
  selectedPlayerProjection: null,
  // 
  playerDetail: [],
  playerDetailLoading: false,
  playerDetailError: false,

  lineupDetails: [],
  lineupDetailsLoading: false,
  lineupDetailsError: null,

  lineupPosts: [],
  lineupPostsLoading: false,
  lineupPostsError: null,

  leaderBoardList: [],
  leaderBoardListLoading: false,
  leaderBoardListError: null,

  livePlayerOddsById: {}
};

const matchesSlice = createSlice({
  name: "matches",
  initialState,
  reducers: {
    setSelectedProjection(state, action) {
      state.selectedPlayerProjection = action.payload;
    },
    clearSelectedProjection(state, action) {
      state.selectedPlayerProjection = null
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
      // state.page = 1;
      // state.playersFlat = [];
      // state.hasMore = true;
    },
    clearSearchQuery(state) {
      state.searchQuery = "";
      // state.page = 1;
      // state.playersFlat = [];
      // state.hasMore = true;
    },
    incrementPage(state) {
      if (state.hasMore && state.status !== "loading") {
        state.page += 1;
      }
    },
    resetPagination(state) {
      state.page = 1;
      state.playersFlat = [];
      state.hasMore = true;
      state.totalPages = 1;
      state.matches = [];
    },
    incrementLineupPage(state) {
      if (
        state.getLineupConfigsHasMore &&
        state.getLineupConfigsStatus !== "loading"
      ) {
        state.getLineupConfigsPage += 1;
      }
    },
    resetGetLineupConfig(state) {
      state.getLineupConfigsPage = 1;
      state.getLineupConfigsStatus = "idle"
      state.getLineupConfigs = [];
      state.getLineupConfigsHasMore = true;
      state.getLineupConfigsTotalPages = 1;
    },
    setCurrentMarketId(state, action) {
      if (state.currentMarketId !== action.payload) {
        state.currentMarketId = action.payload;
        state.page = 1;
        state.playersFlat = [];
        state.hasMore = true;
        state.totalPages = 1;
        state.matches = [];
      }
    },
    addOrUpdatePick(state, action) {
      const currentMatch = action.payload;
      const idx = state.selectedMatches.findIndex(
        (i) => i.id === currentMatch.id
      );
      if (idx > -1) {
        state.selectedMatches[idx] = {
          ...state.selectedMatches[idx],
          type: currentMatch.type,
          selectedOdd: currentMatch?.selectedOdd
        };
      } else {
        state.selectedMatches.push(currentMatch);
      }
    },
    setPickType(state, action) {
      const { id, type } = action.payload;
      const idx = state.selectedMatches.findIndex((i) => i.id === id);
      if (idx > -1) state.selectedMatches[idx].type = type;
    },
    removePick(state, action) {
      const { id } = action.payload;
      state.selectedMatches = state.selectedMatches.filter((c) => c.id !== id);
    },

    clearPicks(state) {
      state.selectedMatches = [];
    },
    clearPlayers(state) {
      state.playersFlat = [];
      state.matches = [];
    },
    setPlayerId(state, action) {
      const selectedId = action.payload;
      if (selectedId == null) {
        state.playerId = null
        state.playerDetails = []
        state.currentMarketId = null
      } else {
        const index = state.playersFlat.findIndex(
          (p) => p.playerId == selectedId
        );
        if (index !== -1) {
          state.playerId = selectedId;
          state.currentPlayerIndex = index;
          state.playerDetails = state.playersFlat[index];
        }
      }
    },
    nextPlayer(state) {
      if (state.playersFlat.length == 0) return;
      const nextIndex = state.currentPlayerIndex + 1;
      if (nextIndex < state.playersFlat.length) {
        state.currentPlayerIndex = nextIndex;
        const nextPlayer = state.playersFlat[nextIndex];
        state.playerId = nextPlayer.playerId;
        state.playerDetails = nextPlayer;
      }
    },
    prevPlayer(state) {
      if (state.playersFlat.length === 0) return
      const prevIndex = state.currentPlayerIndex - 1
      if (prevIndex >= 0) {
        state.currentPlayerIndex = prevIndex
        const player = state.playersFlat[prevIndex]
        state.playerId = player.playerId
        state.playerDetails = player
      }
    },
    setAllPlayers(state, action) {
      state.getAllPlayers = action.payload
    },
    setSelectedPlayerIdAndMatchId(state, action) {
      state.selectedPlayerIdAndMatchId = action.payload
    },
    setSelectedLeagueId(state, action) {
      state.selectedleagueId = action.payload
    },
    updateLivePlayerOdds(state, action) {
      const data = action.payload;
      const providerOddId = data.providerOddId;
      if (!providerOddId) return;
      state.livePlayerOddsById[providerOddId] = data;
      const playerIndex = state.playersFlat.findIndex(
        player => player.providerOddId === providerOddId
      );

      if (playerIndex !== -1) {
        state.playersFlat[playerIndex] = {
          ...state.playersFlat[playerIndex],
          oddMoreValue: data.oddMoreValue ?? state.playersFlat[playerIndex].oddMoreValue,
          oddLessValue: data.oddLessValue ?? state.playersFlat[playerIndex].oddLessValue,

        };
      }
    },

    updateLineUp(state, action) {
      const data = action.payload;
      const lineupId = data.id;
      if (!lineupId) return;

      const apiLineups = state.getLineupConfigs?.data?.lineups || [];


      const transformedLineups = apiLineups.map(lineup => {
        if (lineup?.id === lineupId) {
          return { ...lineup, ...data }
        }
        else {
          return { ...lineup }
        }
      });
      state.getLineupConfigs.data.lineups = transformedLineups;

    }

  },
  extraReducers: (builder) => {
    builder
      .addCase(matchPlayers.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(matchPlayers.fulfilled, (state, action) => {
        state.status = "succeeded";
        const newData = action.payload || {};
        console.log(newData, "newData")
        const newPlayers = flattenPlayers(newData);
        if (state.page === 1) {
          state.playersFlat = newPlayers;
        } else {
          const existingIds = new Set(state.playersFlat.map((p) => p.id));
          const uniqueNewPlayers = newPlayers.filter(
            (p) => !existingIds.has(p.id)
          );
          state.playersFlat = [...state.playersFlat, ...uniqueNewPlayers];
        }
        state.totalPages = newData.totalPages || 1;
        state.totalCount = newData.count || 0;
        state.hasMore = state.page < state.totalPages;
        state.matches = newData;
      })
      .addCase(matchPlayers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to load matches";
        state.hasMore = false;
      })
      .addCase(getLineupConfigurations.pending, (state) => {
        state.lineupConfigurationLoading = true;
        state.lineupConfigurationError = null;
      })
      .addCase(getLineupConfigurations.fulfilled, (state, action) => {
        state.lineupConfiguration = action.payload;
        state.lineupConfigurationLoading = false;
        state.lineupConfigurationError = null;
      })
      .addCase(getLineupConfigurations.rejected, (state, action) => {
        state.lineupConfiguration = [];
        state.lineupConfigurationError = action.payload;
        state.lineupConfigurationLoading = false;
      })

      .addCase(getPickempayout.pending, (state) => {
        state.pickemPayoutsLoading = true;
        state.PickempayoutsError = null;
      })
      .addCase(getPickempayout.fulfilled, (state, action) => {
        state.pickemPayouts = action.payload;
        state.pickemPayoutsLoading = false;
        state.PickempayoutsError = null;
      })
      .addCase(getPickempayout.rejected, (state, action) => {
        state.pickemPayouts = [];
        state.PickempayoutsError = action.payload;
        state.pickemPayoutsLoading = false;
      })
      .addCase(createLineupConfiguration.pending, (state) => {
        state.createLineupConfigLoading = true;
      })
      .addCase(
        createLineupConfiguration.fulfilled,
        (state, { payload } = {}) => {
          state.createLineupConfig = payload;
          state.createLineupConfigLoading = false;
          state.selectedMatches = [];
        }
      )
      .addCase(
        createLineupConfiguration.rejected,
        (state, { payload } = {}) => {
          state.createLineupConfigLoading = false;
          state.createLineupConfigError = payload;
        }
      )
      .addCase(getLineupConfig.pending, (state) => {
        state.getLineupConfigsStatus = "loading";
        state.getLineupConfigsError = null;
      })
      .addCase(getLineupConfig.fulfilled, (state, action) => {
        state.getLineupConfigsStatus = "succeeded";
        const newData = action.payload || {};
        const newLineups = newData?.data?.lineups || [];

        if (
          state.getLineupConfigsPage === 1 ||
          !state.getLineupConfigs?.data?.lineups
        ) {
          state.getLineupConfigs = newData;
        } else {
          state.getLineupConfigs.data.lineups = [
            ...state.getLineupConfigs.data.lineups,
            ...newLineups,
          ];
        }

        state.getLineupConfigsTotalPages =
          newData.data.pagination.totalPages || 1;
        state.getLineupConfigsTotalCount =
          newData.data.pagination.totalItems || 0;
        state.getLineupConfigsHasMore =
          state.getLineupConfigsPage <
          (newData.data.pagination.totalPages || 1);
      })

      .addCase(getLineupConfig.rejected, (state, action) => {
        state.getLineupConfigs = null;
        state.getLineupConfigsError = action.payload;
        state.getLineupConfigsStatus = false;
      })
      .addCase(matchPlayerById.pending, (state) => {
        state.playerDetailLoading = true,
          state.playerDetailError = null
      })
      .addCase(matchPlayerById.fulfilled, (state, action) => {
        state.playerDetailLoading = false,
          state.playerDetail = action.payload
      })
      .addCase(matchPlayerById.rejected, (state, action) => {
        state.playerDetailLoading = false,
          state.playerDetailError = action.payload
        state.playerDetail = []
      })
      // 
      .addCase(getLineupDetail.pending, (state) => {
        state.lineupDetailsLoading = true,
          state.lineupDetailsError = null
      })
      .addCase(getLineupDetail.fulfilled, (state, action) => {
        state.lineupDetailsLoading = false,
          state.lineupDetails = action.payload
      })
      .addCase(getLineupDetail.rejected, (state, action) => {
        state.lineupDetailsLoading = false,
          state.lineupDetailsError = action.payload
        state.lineupDetails = []
      })

      .addCase(getLineupsPostStructure.pending, (state) => {
        state.lineupPostsLoading = true,
          state.lineupPostsError = null
      })
      .addCase(getLineupsPostStructure.fulfilled, (state, action) => {
        state.lineupPostsLoading = false,
          state.lineupPosts = action.payload
      })
      .addCase(getLineupsPostStructure.rejected, (state, action) => {
        state.lineupPostsLoading = false,
          state.lineupPostsError = action.payload
        state.lineupPosts = []
      })

      .addCase(getLeaderBoardList.pending, (state) => {
        state.leaderBoardListLoading = true,
          state.leaderBoardListError = null
      })
      .addCase(getLeaderBoardList.fulfilled, (state, action) => {
        state.leaderBoardListLoading = false,
          state.leaderBoardList = action.payload
      })
      .addCase(getLeaderBoardList.rejected, (state, action) => {
        state.leaderBoardListLoading = false,
          state.leaderBoardListError = action.payload
        state.leaderBoardList = []
      })
      .addCase(enableEarlyPayoutThunk.fulfilled, (state, action) => {
        const lineupId = action.payload.lineupId;

        if (state.getLineupConfigs?.data?.lineups) {
          state.getLineupConfigs.data.lineups =
            state.getLineupConfigs.data.lineups.filter(
              (lineup) => lineup.id !== lineupId
            );
        }
      });

  },
});

function flattenPlayers(matches) {
  const out = [];
  if (matches?.rows && Array.isArray(matches.rows)) {
    matches.rows.forEach((m, mi) => {
      out.push({
        ...m,
        name: m.name || m.playerName || "Unknown Player",
        matchIndex: mi,
        id: m.id || `player-${mi}-${Date.now()}`,
      });
    });
  }
  return out;
}

export const {
  setSearchQuery,
  clearSearchQuery,
  incrementPage,
  resetPagination,
  setCurrentMarketId,
  addOrUpdatePick,
  setPickType,
  removePick,
  clearPicks,
  clearPlayers,
  incrementLineupPage,
  resetGetLineupConfig,
  setPlayerId,
  prevPlayer,
  nextPlayer,
  setSelectedLeagueId,
  setAllPlayers,
  setSelectedPlayerIdAndMatchId,
  updateLivePlayerOdds,
  setSelectedProjection,
  clearSelectedProjection,

  updateLineUp,
} = matchesSlice.actions;

export default matchesSlice.reducer;
