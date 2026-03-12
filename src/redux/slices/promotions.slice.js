import { createSlice } from "@reduxjs/toolkit";
import { getRefferedUsersList } from "../thunk/promotions.thunk";

const PromotionsSlice = createSlice({
  name: "promotions",
  initialState: {
    getRefferedUsers: [],
    getRefferedUsersLoading: false,
    getRefferedUsersError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getRefferedUsersList.pending, (state) => {
        state.getRefferedUsersLoading = true;
      })
      .addCase(getRefferedUsersList.fulfilled, (state, { payload } = {}) => {
        state.getRefferedUsersLoading = false;
        state.getRefferedUsers = payload;
      })
      .addCase(getRefferedUsersList.rejected, (state, { payload } = {}) => {
        state.getRefferedUsersLoading = false;
        state.getRefferedUsers = [];
        state.getRefferedUsersError = payload;
      });
  },
});

export default PromotionsSlice.reducer;
