import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchLeaderBoard, fetchLineupConfig, fetchLineupConfiguration, fetchLineupDetail, fetchMatchPlayerById, fetchMatchPlayers, fetchPickempayout } from "../../network/getRequests";
import { createLineUp, lineupsPostStructure } from "../../network/postRequests";
import toast from "react-hot-toast";

export const matchPlayers = createAsyncThunk(
  "matches/players",
  async (data, thunkApi) => {
    try {
      const res = await fetchMatchPlayers(data);
      console.log(res,"newData-responce")
      return res?.data?.data;
    } catch (error) {
      console.error("Match Players Error:", error);
      return thunkApi.rejectWithValue(
        error?.response?.data?.message ||
        (error && error[0] && error[0]?.description) ||
        "Failed to fetch players"
      );
    }
  }
);

export const matchPlayerById = createAsyncThunk(
  "matchPlayerById",
  async (data, thunkApi) => {
    try {
      const res = await fetchMatchPlayerById(data);
      return res?.data?.data;
    } catch (error) {
      console.error("Match Players Error:", error);
      return thunkApi.rejectWithValue(
        error?.response?.data?.message ||
        (error && error[0] && error[0]?.description) ||
        "Failed to fetch players"
      );
    }
  }
);

export const getLineupConfigurations = createAsyncThunk(
  'fetch/lineup-config',
  async (data, thunkApi) => {
    try {
      const res = await fetchLineupConfiguration();
      return res?.data?.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
)

export const getLineupConfig = createAsyncThunk(
  'fetch/lineups',
  async (data, thunkApi) => {
    try {
      const res = await fetchLineupConfig(data);
      return res?.data?.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
)


export const createLineupConfiguration = createAsyncThunk(
  'create/lineup-config',
  async (data, thunkApi) => {
    try {
      const res = await createLineUp(data);
      if (res) {
        toast.success(res?.data?.data?.message)
      }
      return res?.data?.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
)

export const getPickempayout = createAsyncThunk(
  'fetch/pickem-payouts',
  async (data, thunkApi) => {
    try {
      const res = await fetchPickempayout();
      return res?.data?.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
)


export const getLineupDetail = createAsyncThunk(
  'fetch/lineup-detail',
  async (data, thunkApi) => {
    try {
      const res = await fetchLineupDetail(data);
      return res?.data?.data.lineUpDetail;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
)

export const  getLeaderBoardList = createAsyncThunk(
  'fetch/leader-board-list',
  async (data, thunkApi) => {
    try {
      const res = await fetchLeaderBoard(data);
      return res?.data?.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
)

export const getLineupsPostStructure = createAsyncThunk(
  'post/lineups-structures',
  async (data, thunkApi) => {
    try {
      const res = await lineupsPostStructure(data);
      return res?.data?.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
)