import { createAsyncThunk } from "@reduxjs/toolkit";
import {  getMyTransactions, getTransactionsService } from "../../network/getRequests";

export const getTransactionsList=createAsyncThunk(
"transactions",async(data,thunkApi)=>{
try{
    const res=await getTransactionsService(data)
    return res?.data?.data
}catch(error){
    return thunkApi.rejectWithValue(
        error?.response?.data?.message ||
          (error && error[0] && error[0]?.description) ||
          "Failed to fetch players"
      );
}
}
)

export const MyTransactionsList=createAsyncThunk("my-transaction",async(data,thunkApi)=>{
try{
 const res=await getMyTransactions(data)
 return res?.data?.data
}catch(error){
    return thunkApi.rejectWithValue(
        error?.response?.data?.message ||
          (error && error[0] && error[0]?.description) ||
          "Failed to fetch players"
      );
}})