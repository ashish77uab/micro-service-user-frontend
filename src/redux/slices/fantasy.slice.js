
import { createSlice } from "@reduxjs/toolkit";
import { loadleagues, } from "../thunk/leagues.thunk";
import { enableEarlyPayoutThunk } from "../thunk/fantasy.thunk";

const initialState = {

  earlyPayoutEnableSubmitting: false,
  earlyPayoutEnableError: null,
  earlyPayoutEnable: null,


};

const fantasySlice = createSlice({
  name: "fantasy",
  initialState,
  reducers: {

  },
  extraReducers: (builder) => {
    builder
      .addCase(enableEarlyPayoutThunk.pending, (state) => {
        state.earlyPayoutEnableSubmitting = true;
        state.earlyPayoutEnableError = null;
        state.earlyPayoutEnable = null;
      })
      .addCase(enableEarlyPayoutThunk.fulfilled, (state, action) => {
        state.earlyPayoutEnableSubmitting = false;
        state.earlyPayoutEnable = action.payload.response;
      })
      .addCase(enableEarlyPayoutThunk.rejected, (state, action) => {
        state.earlyPayoutEnableSubmitting = false;
        state.earlyPayoutEnableError = action.error;
      })
  },
});


export default fantasySlice.reducer;