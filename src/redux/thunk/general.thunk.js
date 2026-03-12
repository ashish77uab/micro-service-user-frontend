import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchLiveChatsService, fetchUpcomingMatches, getAllProducts, getChatGroupId, getCmsPage, getCmsPages, getCountries, getMyProfileStats, getSiteInfoService, getStates } from '../../network/getRequests';
export const fetchProducts = createAsyncThunk(
  'fetch/all-products',
  async (data, thunkApi) => {
    try {
      const res = await getAllProducts(data);
      return res?.data?.products;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);

export const fetchCountries = createAsyncThunk(
  'fetch/all-countries',
  async (data, thunkApi) => {
    try {
      const res = await getCountries();
      return res?.data?.data?.countries;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);


export const fetchStates = createAsyncThunk(
  'fetch/all-states',
  async (data, thunkApi) => {
    try {
      const res = await getStates(data);
      return res?.data?.data?.states;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);


export const fetchCMSPages = createAsyncThunk(
  'fetch/all-pages',
  async (data, thunkApi) => {
    try {
      const res = await getCmsPages();
      return res?.data?.data?.pages;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);


export const fetchCMSPage = createAsyncThunk(
  'fetch/cms-page',
  async (data, thunkApi) => {
    try {
      const res = await getCmsPages(data);
      return res?.data?.data?.page;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);

export const getSiteDetails = createAsyncThunk(
  'fetch/site-info',
  async (data, thunkApi) => {
    try {
      const res = await getSiteInfoService();
      return res?.data?.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);



export const getUpComingAndLiveMatches = createAsyncThunk(
  'fetch/upcmingAndLiveMatches',
  async (data, thunkApi) => {
    try {
      const res = await fetchUpcomingMatches();
      return res?.data?.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);


export const fetchLiveChats = createAsyncThunk(
  'fetch/live-chats',
  async ({ leagueId, page = 1, perPage = 15 }, thunkApi) => {
    try {
      const res = await fetchLiveChatsService(leagueId, page, perPage);

      // Extract data and pagination info
      const apiData = res?.data?.data;

      return {
        data: apiData,
        page,
        hasMore: apiData?.pagination
          ? apiData.pagination.currentPage < apiData.pagination.totalPages
          : false
      };
    } catch (error) {
      return thunkApi.rejectWithValue(
        error?.[0]?.description || error?.message || 'Failed to fetch chats'
      );
    }
  }
);
export const fetchLiveChatGroupId = createAsyncThunk(
  'live-chats-id',
  async (thunkApi) => {
    try {
      const res = await getChatGroupId();
      return res?.data?.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
)

export const myProfileStatsThunk = createAsyncThunk(
  'myProfile-stats',
  async (userId, thunkApi) => {
    try {
      const res = await getMyProfileStats(userId);
      return res?.data?.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error?.response?.data);
    }
  }
)
