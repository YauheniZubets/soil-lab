import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  phValLoaded: false
};

export const pHStatus = createSlice({
  name: 'pHStatus',
  initialState,
  reducers: {
    addPhValRequested: (state) => {
      state.isLoading = true;
      state.phValLoaded = false;
    },
    addPhValSucceeded: (state) => {
      state.isLoading = false;
      state.phValLoaded = true;
    },
    addPhValError: (state) => {
      state.isLoading = false;
    },
  },
})

// Action creators are generated for each case reducer function
export const { addPhValRequested, addPhValSucceeded, addPhValError } = pHStatus.actions

export default pHStatus.reducer;