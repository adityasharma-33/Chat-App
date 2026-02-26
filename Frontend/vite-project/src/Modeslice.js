import { createSlice } from "@reduxjs/toolkit";
import reducer from "./keySlice";
const ModeSlice = createSlice({
    name : "Mode",
    initialState : {
        mode : true,
    },
    reducers : {
        setMode : (state,action)=>{
            state.mode = action.payload
        }
    }
});
export const {setMode} = ModeSlice.actions;
export default ModeSlice.reducer;