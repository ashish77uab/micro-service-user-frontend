import { createSlice } from "@reduxjs/toolkit";
import { resposibleGambling } from "../thunk/responsibleGambling.thunk";

const responsibleGamblingSlice = createSlice({
  name: "responsibleGambling",
  initialState: {
    responsibleGambling: [],
    responsibleGamblingLoading: false,
    responsibleGamblingError: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(resposibleGambling.pending, (state) => {
        (state.responsibleGamblingLoading = true),
          (state.responsibleGamblingError = null);
      })
      .addCase(resposibleGambling.fulfilled, (state, action) => {
        state.responsibleGamblingLoading = false;
        state.responsibleGambling = action.payload;
        state.responsibleGamblingError = null;
      })
      .addCase(resposibleGambling.rejected, (state, action) => {
        state.responsibleGamblingLoading = false;
        state.responsibleGamblingError = action.payload;
        state.responsibleGambling = [];
      });
  },
});

export default responsibleGamblingSlice.reducer