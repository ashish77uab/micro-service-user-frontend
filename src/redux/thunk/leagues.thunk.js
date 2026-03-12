import { createAsyncThunk } from "@reduxjs/toolkit"
import { fetchLeagues, fetchMarketsForLeagues, getGameMatches } from "../../network/getRequests";

export const loadleagues = createAsyncThunk("leagues",async (data, thunkApi) => {
  try {
    const res = await fetchLeagues();
    return res?.data?.data;
  } catch (error) {
    return thunkApi.rejectWithValue(
      error && error[0] && error[0]?.description
    );
  }
})

export const marketsForLeagues = createAsyncThunk("leagues/markets",async (data, thunkApi) => {
  try {
    const res = await fetchMarketsForLeagues(data);
    return res?.data?.data;
  } catch (error) {
    return thunkApi.rejectWithValue(
      error && error[0] && error[0]?.description
    );
  }
})

export const gameMatches = createAsyncThunk("game/matches",async ({ leagueId, page = 1, perPage  }, thunkApi) => {
  try {
    const parasm={
      page:page,
      perPage:perPage
    }
    const res = await getGameMatches(leagueId,parasm);
    return res?.data?.data;
  } catch (error) {
    return thunkApi.rejectWithValue(
      error && error[0] && error[0]?.description
    );
  }
})