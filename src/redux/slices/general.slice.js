
import { createSlice } from "@reduxjs/toolkit";
import {
  fetchProducts,
  fetchCountries,
  getSiteDetails,
  fetchLiveChats,
  fetchLiveChatGroupId,
  myProfileStatsThunk,
  getUpComingAndLiveMatches,
  fetchStates,
  fetchCMSPages,
  fetchCMSPage,
} from "../thunk/general.thunk";

const generalSlice = createSlice({
  name: "products",
  initialState: {
    products: null,
    productsLoding: false,
    productsError: null,
    countries: [],
    countriesLoding: false,
    countriesError: null,


    states: [],
    statesLoading: false,
    statesError: null,



    cmsPages: [],
    cmsPagesLoading: false,
    cmsPagesError: null,


    cmsPageDetails: [],
    cmsPagesDetailsLoading: false,
    cmsPagesDetailsError: null,



    upComingAndLiveMatches: null,
    upComingAndLiveMatchesLoading: false,
    upComingAndLiveMatchesError: false,

    siteDetails: null,
    siteDetailsLoading: false,
    siteDetailsError: null,

    liveChats: {
      chatDetails: [],
      pagination: {
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
        itemsPerPage: 15,
        hasMore: false
      }
    },
    liveChatsLoading: false,
    liveChatsError: null,

    ChatGroupId: null,
    ChatGroupIdLoading: null,
    ChatGroupIdError: null,

    myProfileStats: null,
    myProfileStatsLoading: false,
    myProfileStatsError: null,
    isAccountInPrivate: false,
  },
  reducers: {
    resetLiveChats: (state) => {
      state.liveChats = {
        chatDetails: [],
        pagination: {
          currentPage: 1,
          totalPages: 1,
          totalItems: 0,
          itemsPerPage: 15,
          hasMore: false
        }
      };
      state.liveChatsError = null;
    },

    addNewChatMessage: (state, action) => {
      const newMessage = action.payload;
      const exists = state.liveChats.chatDetails.some(
        chat => chat.messageId === newMessage.messageId || chat.id === newMessage.id
      );
      if (!exists) {
        state.liveChats.chatDetails.push(newMessage);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.productsLoding = true;
      })
      .addCase(fetchProducts.fulfilled, (state, { payload } = {}) => {
        state.productsLoding = false;
        state.products = payload;
      })
      .addCase(fetchProducts.rejected, (state, { payload } = {}) => {
        state.productsLoding = false;
        state.error = payload.message;
      })

      .addCase(getUpComingAndLiveMatches.pending, (state) => {
        state.upComingAndLiveMatchesLoading = true;
      })
      .addCase(getUpComingAndLiveMatches.fulfilled, (state, { payload } = {}) => {
        state.upComingAndLiveMatchesLoading = false;
        state.upComingAndLiveMatches = payload;
      })
      .addCase(getUpComingAndLiveMatches.rejected, (state, { payload } = {}) => {
        state.upComingAndLiveMatchesLoading = false;
        state.upComingAndLiveMatchesError = payload.message;
      })



      .addCase(fetchCountries.pending, (state) => {
        state.countriesLoding = true;
      })
      .addCase(fetchCountries.fulfilled, (state, { payload } = {}) => {
        state.countriesLoding = false;
        state.countries = payload;
      })
      .addCase(fetchCountries.rejected, (state, { payload } = {}) => {
        state.countriesLoding = false;
        state.countries = [];
        state.countriesError = payload.message;
      })



      .addCase(fetchStates.pending, (state) => {
        state.statesLoading = true;
      })
      .addCase(fetchStates.fulfilled, (state, { payload } = {}) => {
        state.statesLoading = false;
        state.states = payload;
      })
      .addCase(fetchStates.rejected, (state, { payload } = {}) => {
        state.statesLoading = false;
        state.states = [];
        state.statesError = payload.message;
      })





      .addCase(fetchCMSPages.pending, (state) => {
        state.cmsPagesLoading = true;
      })
      .addCase(fetchCMSPages.fulfilled, (state, { payload } = {}) => {
        state.cmsPagesLoading = false;
        state.cmsPages = payload;
      })
      .addCase(fetchCMSPages.rejected, (state, { payload } = {}) => {
        state.cmsPagesLoading = false;
        state.cmsPages = [];
        state.cmsPagesError = payload;
      })



      .addCase(fetchCMSPage.pending, (state) => {
        state.cmsPagesDetailsLoading = true;
      })
      .addCase(fetchCMSPage.fulfilled, (state, { payload } = {}) => {
        state.cmsPagesDetailsLoading = false;
        state.cmsPageDetails = payload;
      })
      .addCase(fetchCMSPage.rejected, (state, { payload } = {}) => {
        state.cmsPagesDetailsLoading = false;
        state.cmsPageDetails = {};
        state.cmsPagesDetailsError = payload;
      })


      .addCase(getSiteDetails.pending, (state) => {
        state.siteDetailsLoading = true;
        state.siteDetailsError = null;
      })
      .addCase(getSiteDetails.fulfilled, (state, { payload }) => {
        state.siteDetailsLoading = false;
        state.siteDetails = payload;
      })
      .addCase(getSiteDetails.rejected, (state, { payload }) => {
        state.siteDetailsLoading = false;
        state.siteDetailsError = payload || "Something went wrong";
      })

      .addCase(fetchLiveChats.pending, (state) => {
        state.liveChatsLoading = true;
        state.liveChatsError = null;
      })
      .addCase(fetchLiveChats.fulfilled, (state, { payload }) => {
        state.liveChatsLoading = false;

        const { data, page, hasMore } = payload;

        const paginationData = data?.pagination || {};

        if (page === 1) {
          state.liveChats.chatDetails = data?.chatDetails || [];
        } else {
          const newChats = data?.chatDetails || [];
          const existingIds = new Set(
            state.liveChats.chatDetails.map(chat => chat.id || chat.messageId)
          );

          const uniqueNewChats = newChats.filter(
            chat => !existingIds.has(chat.id || chat.messageId)
          );

          state.liveChats.chatDetails = [
            ...uniqueNewChats,
            ...state.liveChats.chatDetails
          ];
        }

        state.liveChats.pagination = {
          currentPage: paginationData.currentPage || page,
          totalPages: paginationData.totalPages || 1,
          totalItems: paginationData.totalItems || state.liveChats.chatDetails.length,
          itemsPerPage: paginationData.itemsPerPage || 15,
          hasMore: hasMore !== undefined ? hasMore : (paginationData.currentPage < paginationData.totalPages)
        };
      })
      .addCase(fetchLiveChats.rejected, (state, { payload }) => {
        state.liveChatsLoading = false;
        state.liveChatsError = payload?.message || "Failed to fetch live chats";
      })

      .addCase(fetchLiveChatGroupId.pending, (state) => {
        state.ChatGroupIdLoading = true;
        state.ChatGroupIdError = null;
      })
      .addCase(fetchLiveChatGroupId.fulfilled, (state, { payload }) => {
        state.ChatGroupIdLoading = false;
        state.ChatGroupId = payload;
      })
      .addCase(fetchLiveChatGroupId.rejected, (state, { payload }) => {
        state.ChatGroupIdLoading = false;
        state.ChatGroupIdError =
          payload?.message || "Failed to fetch live chats";
      })
      .addCase(myProfileStatsThunk.pending, (state) => {
        state.myProfileStatsLoading = true,
          state.myProfileStatsError = null
      })
      .addCase(myProfileStatsThunk.fulfilled, (state, { payload }) => {
        state.myProfileStatsLoading = false,
          state.myProfileStats = payload
        state.myProfileStatsError = null
      })
      .addCase(myProfileStatsThunk.rejected, (state, { payload }) => {
        state.myProfileStatsLoading = false,
          state.myProfileStatsError = payload,
          state.myProfileStats = null

        if (payload?.errors?.length) {
          const privateError = payload.errors.find(
            (err) =>
              err?.name === "UserProfileIsPrivateError" || err?.errorCode === 3058
          );

          if (privateError) {
            state.isAccountInPrivate = true;
          }
        }
      })

  },
});

export const { resetLiveChats, addNewChatMessage } = generalSlice.actions;
export default generalSlice.reducer;