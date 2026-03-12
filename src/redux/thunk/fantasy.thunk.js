import { createAsyncThunk } from "@reduxjs/toolkit"
import { enableEarlyPayoutService } from "../../network/postRequests";
import toast from "react-hot-toast";

export const enableEarlyPayoutThunk = createAsyncThunk("fantasy", async (data, thunkApi) => {
  try {
    const res = await enableEarlyPayoutService(data);


    toast.success("Cashout successfully!");


    return {
      response: res?.data?.data,
      lineupId: data?.lineupId,
    };
  } catch (error) {
    return thunkApi.rejectWithValue(
      error && error[0] && error[0]?.description
    );
  }
})

