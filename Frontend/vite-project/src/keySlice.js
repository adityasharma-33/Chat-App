import { createSlice } from "@reduxjs/toolkit";

const keySlice = createSlice({
  name: "PrivateSlice",
  initialState: {
    privateKey: null,
  },
  reducers: {
    setPrivateKey: (state, action) => {
      state.privateKey = action.payload;
    },
    clearPrivateKey: (state) => {
      state.privateKey = null;
    }
  },
});

export const { setPrivateKey, clearPrivateKey } = keySlice.actions;
export default keySlice.reducer;
