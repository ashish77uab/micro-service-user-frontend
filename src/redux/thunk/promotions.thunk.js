import { createAsyncThunk } from "@reduxjs/toolkit";
import {  getRefferedUsers } from "../../network/getRequests";

export const getRefferedUsersList = createAsyncThunk(
  "fetch/reffered-users",
  async (data, thunkApi) => {
    try {
      const res = await getRefferedUsers(data);
      return res?.data.data
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);
