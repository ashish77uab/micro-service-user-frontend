
import { createSlice } from "@reduxjs/toolkit";
import { gameMatches, loadleagues, marketsForLeagues } from "../thunk/leagues.thunk";

const initialState = {
  leagues: [],
  leaguesStatus: "",     
  leaguesError: null,

  markets: [],
  marketsStatus: "",     
  marketsError: null,

  gameMatcheList: [],
  gameMatchesFlat: [], 
  gameMatchesStatus: "", 
  gameMatchesError: null,
  gameMatchesPage: 1,
  gameMatchesHasMore: true,
  gameMatchesTotalPages: 1,
  gameMatchesTotalCount: 0,

  selectedMarketId: null,
  applySelectedGames: false,
  selectedGameMatches: [],
};

const leaguesSlice = createSlice({
  name: "leagues",
  initialState,
  reducers: { 
    setSelectedMarketId: (state, action) => {
      state.selectedMarketId = action.payload;
    },
    clearSelectedMarketId: (state) => {
      state.selectedMarketId = null;
    },
    setApplySelectedGames: (state, action) => {
      state.applySelectedGames = action.payload;
    },
    setSelectedGameMatches: (state, action) => {
      state.selectedGameMatches = action.payload;
    },
    clearSelectedGameMatches: (state) => {
      state.applySelectedGames = false
      state.selectedGameMatches = [];
    },
    incrementGameMatchesPage: (state) => {
      if (state.gameMatchesHasMore && state.gameMatchesStatus !== "loading") {
        state.gameMatchesPage += 1;
      }
    },
    resetGameMatchesPagination: (state) => {
      state.gameMatchesPage = 1;
      state.gameMatchesFlat = [];
      state.gameMatchesHasMore = true;
      state.gameMatchesTotalPages = 1;
      state.gameMatcheList = [];
    },
    clearGameMatches: (state) => {
      state.gameMatchesFlat = [];
      state.gameMatcheList = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadleagues.pending, (state) => {
        state.leaguesStatus = "loading";
        state.leaguesError = null;
      })
      .addCase(loadleagues.fulfilled, (state, action) => {
        state.leaguesStatus = "succeeded";
        state.leagues = action.payload || [];
      })
      .addCase(loadleagues.rejected, (state, action) => {
        state.leaguesStatus = "failed";
        state.leaguesError = action.error?.message || "Failed to load matches";
      })

      .addCase(marketsForLeagues.pending, (state) => {
        state.marketsStatus = "loading";
        state.marketsError = null;
      })
      .addCase(marketsForLeagues.fulfilled, (state, action) => {
        state.marketsStatus = "succeeded";
        state.markets = action.payload || [];
      })
      .addCase(marketsForLeagues.rejected, (state, action) => {
        state.marketsStatus = "failed";
        state.marketsError = action.error?.message || "Failed to load markets";
      })

      .addCase(gameMatches.pending, (state) => {
        state.gameMatchesStatus = "loading";
        state.gameMatchesError = null;
      })
      .addCase(gameMatches.fulfilled, (state, action) => {
        state.gameMatchesStatus = "succeeded";
        const newData = action.payload || {};
        const newGames = flattenGameMatches(newData);
        
        if (state.gameMatchesPage === 1) {
          state.gameMatchesFlat = newGames;
        } else {
          const existingIds = new Set(state.gameMatchesFlat.map((g) => g.id));
          const uniqueNewGames = newGames.filter((g) => !existingIds.has(g.id));
          state.gameMatchesFlat = [...state.gameMatchesFlat, ...uniqueNewGames];
        }
        
        state.gameMatchesTotalPages = newData.totalPages || 1;
        state.gameMatchesTotalCount = newData.count || 0;
        state.gameMatchesHasMore = state.gameMatchesPage < state.gameMatchesTotalPages;
        state.gameMatcheList = newData;
      })
      .addCase(gameMatches.rejected, (state, action) => {
        state.gameMatchesStatus = "failed";
        state.gameMatchesError = action.payload || "Failed to load game matches";
        state.gameMatchesHasMore = false;
      });
  },
});

function flattenGameMatches(matches) {
  const out = [];
  if (matches?.rows && Array.isArray(matches.rows)) {
    matches.rows.forEach((m, index) => {
      out.push({
        ...m,
        matchIndex: index,
        id: m.id || `game-${index}-${Date.now()}`,
      });
    });
  }
  return out;
}

export const { 
  setSelectedMarketId, 
  clearSelectedMarketId, 
  clearSelectedGameMatches, 
  setApplySelectedGames, 
  setSelectedGameMatches,
  incrementGameMatchesPage,
  resetGameMatchesPagination,
  clearGameMatches,
} = leaguesSlice.actions;

export default leaguesSlice.reducer;