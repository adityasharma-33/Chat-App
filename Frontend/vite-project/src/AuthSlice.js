import { createAsyncThunk, createSlice, } from '@reduxjs/toolkit'
import axiosClient from './Utils/Axios'


export const registerUser = createAsyncThunk(
    'auth/register',
    async(userData, {rejectWithValue})=>{
        try {
            const response = await axiosClient.post('/user/register',userData);
            return response.data.user;
        }
        catch(error){
            return rejectWithValue(
                 error.response?.data?.message || error.message
            );
        }
    }
);

export const loginUser = createAsyncThunk(
    'auth/login',
    async(credential,{rejectWithValue})=>{
        try{
            const response = await axiosClient.post('/user/login',credential);
            return response.data.user;
        }
        catch(error){
            return rejectWithValue(
                 error.response?.data?.msg || error.message
            );
        }
    }

)

export const checkAuth = createAsyncThunk(
    'auth/check',
    async(_,{rejectWithValue})=>{
        try{
            const response = await axiosClient.get('/user/checkauth');
            return response.data.user;
        }
        catch(error){
            return rejectWithValue(
                 error.response?.data?.message || error.message
            );
        }
    }
)
export const logoutUser = createAsyncThunk(
    'auth/logout',
    async(_,{rejectWithValue})=>{
        try{
            await axiosClient.post('/user/logout');
            return null;
        }
        catch(error){
            return rejectWithValue(
                 error.response?.data?.message || error.message
            )
        }
    }
)


const Authslice = createSlice({
name : 'auth',
initialState : {
    user : null,
    isAuthenticated : false,
     authLoading: true, 
    loading :false,
    error : null

},
reducers : {

},
extraReducers : (builder)=> {
builder
// Registe user case 
.addCase(registerUser.pending,(state)=>{
    state.loading = true,
    state.error = null;
})
.addCase(registerUser.fulfilled,(state,action)=>{
    state.loading = false,
    state.isAuthenticated = !!action.payload;
    state.user = action.payload;
})
.addCase(registerUser.rejected,(state,action)=>{
    state.loading = false;
    state.isAuthenticated = false;
    state.error = action.payload|| 'something went wrong';
    state.user = null;

})
// Login user case 
.addCase(loginUser.pending,(state)=>{
    state.loading=true;
    state.error = null;
})
.addCase(loginUser.fulfilled,(state,action)=>{
    state.loading = false;
    state.error = null;
    state.isAuthenticated = !!action.payload;
    state.user = action.payload;
})
.addCase(loginUser.rejected,(state,action)=>{
    state.loading = false;
    state.isAuthenticated = false;
    state.error = action.payload || 'something went wrong';
    state.user = null;
})
//  check Auth case 
.addCase(checkAuth.pending,(state)=>{
      state.authLoading = true;
  state.error = null;
    // state.loading = true;
    // state.error = null;
})
.addCase(checkAuth.fulfilled,(state,action)=>{
      state.authLoading = false;
  state.user = action.payload;
  state.isAuthenticated = !!action.payload;
    // state.loading = false;
    // state.user = action.payload;
    // state.isAuthenticated = !!action.payload;
})
.addCase(checkAuth.rejected,(state,action)=>{
    // state.loading = false;
    // state.error = action.payload || 'someting went wrong';
    // state.isAuthenticated = false;
    // state.user = null;
      state.authLoading = false;
  state.user = null;
  state.isAuthenticated = false;
//   state.error = action.payload || "Auth failed";
})

// logout user case 
 .addCase(logoutUser.pending,(state)=>{
    state.loading = true;
    state.error = null;
})
.addCase(logoutUser.fulfilled,(state,action)=>{
    state.loading = false;
    state.user = null;
    state.isAuthenticated = false;
    state.error = null;
})
.addCase(logoutUser.rejected,(state,action)=>{
    state.loading = false;
    state.error = action.payload || 'someting went wrong';
    state.isAuthenticated = false;
    state.user = null;
})

}
})
export default Authslice.reducer;