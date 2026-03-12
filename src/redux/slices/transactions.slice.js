import { createSlice } from "@reduxjs/toolkit";
import {  getTransactionsList, MyTransactionsList } from "../thunk/transactions.thunk";

const transactionsSlice = createSlice({
  name: "transactionsSlice",
  initialState: {
    // lineup transactions
    getTransactionsLoading: false,
    getTransactions: [],
    getTransactionsError: null,
  // my transactions
  myTransactions:[],
  myTransactionsLoading:false,
  myTransactionsError:null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTransactionsList.pending, (state) => {
        (state.getTransactionsLoading = true),
          (state.getTransactionsError = null);
      })
      .addCase(getTransactionsList.fulfilled, (state, action) => {
        (state.getTransactionsLoading = false),
          (state.getTransactions = action.payload),
          (state.getTransactionsError = null);
      })
      .addCase(getTransactionsList.rejected, (state, action) => {
        state.getTransactionsLoading = false;
        state.getTransactionsError = action.payload;
        state.getTransactions = [];
      })
      .addCase(MyTransactionsList.pending,(state)=>{
        state.myTransactionsLoading=true
        state.myTransactionsError=null
      })
      .addCase(MyTransactionsList.fulfilled,(state,action)=>{
        state.myTransactionsLoading=false
        state.myTransactionsError=null
        state.myTransactions=action.payload
      })
      .addCase(MyTransactionsList.rejected,(state,action)=>{
        state.myTransactionsLoading=false
        state.myTransactionsError=action.payload
        state.myTransactions=[]
      })
  },
});
export default transactionsSlice.reducer;
