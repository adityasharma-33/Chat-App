import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../AuthSlice"
// import PrivatekeyReducer from "../keySlice"
import ModeReducer from "../Modeslice"
const store = configureStore({
reducer : {
    auth : authReducer,
    Mode : ModeReducer,
}
})
export default store;