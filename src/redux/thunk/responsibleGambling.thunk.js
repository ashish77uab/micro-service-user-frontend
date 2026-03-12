import { createAsyncThunk } from "@reduxjs/toolkit";
import { getResposibleGambling } from "../../network/getRequests";
import { updateGamblingDataService } from "../../network/postRequests";

export const resposibleGambling = createAsyncThunk(
  "get-gamblingData",
  async (data, thunkApi) => {
    try {
      const res = await getResposibleGambling();
      return res?.data.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);
export const updateGamblingData =createAsyncThunk(
  "update-gamblingData",async(data,thunkApi)=>{
 try{
 const res=await updateGamblingDataService(data)
 return res?.data?.data
 }catch(error){
  return thunkApi.rejectWithValue(
    error && error[0] && error[0].fields?.[0] || error && error[0] && error[0].description
  )
 }
  }
)

