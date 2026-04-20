import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance/axiosInstance";
import { endpoint_Logout, endpoint_Signin, endpoint_Signup } from "../../api/apiUrl/apiUrl";

// register action
export const userRegister = createAsyncThunk('handleUserSlice/userRegister',
    async (data) => {
        console.log('Received data for register in action',data);
        const res = await axiosInstance.post(endpoint_Signup, data, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        console.log('Registration response from action', res);

        return res?.data;
    }
)

// login action
export const userLogin = createAsyncThunk('handleUserSlice/userLogin',
    async (data) => {
        // console.log('Received data for login in action', data);
        const res = await axiosInstance.post(endpoint_Signin, data, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        // console.log('Login response from action', res);

        return res.data;
    }
)

// logout action
export const userLogout = createAsyncThunk('handleUserSlice/userLogout',
    async (refresh_token_obj) => {
        // console.log('Received refresh token for logout in action', refresh_token_obj);

        const res = await axiosInstance.post(endpoint_Logout, refresh_token_obj);

        // console.log('Logout response from action', res);
        return res.data;
    }
)

const initialState = {
    isLoading: false,
    getData: {},
    error: null
}

export const handleUserSlice = createSlice({
    name: 'handleUserSlice',
    initialState,
    extraReducers: (builder) => {

        // register 
        builder.addCase(userRegister.pending, (state, action) => {
            state.isLoading = true;
        })
        builder.addCase(userRegister.fulfilled, (state, action) => {
            // console.log('Action from registration slice resolve',action);

            state.isLoading = false;
            state.getData = action.payload;
            state.error = null;
        })
        builder.addCase(userRegister.rejected, (state, action) => {
            // console.log('Action from registration slice reject',action);

            state.isLoading = false;
            state.error = action.error.message;
        })

        // login 
        builder.addCase(userLogin.pending, (state, action) => {
            state.isLoading = true;
        })
        builder.addCase(userLogin.fulfilled, (state, action) => {
            state.isLoading = false;
            state.getData = action.payload;
            state.error = null;
        })
        builder.addCase(userLogin.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        })

        // logout
        builder.addCase(userLogout.pending, (state, action) => {
            state.isLoading = true;
        })
        builder.addCase(userLogout.fulfilled, (state, action) => {
            state.isLoading = false;
            state.error = null;
        })
        builder.addCase(userLogout.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        })
    }
});

export default handleUserSlice.reducer;