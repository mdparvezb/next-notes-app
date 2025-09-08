import { createSlice } from "@reduxjs/toolkit";

const appSlicer = createSlice({
  name: "appSlicer",
  initialState: {
    openModal: false,
    user: null,
    emailID: null
  },
  reducers: {
    setOpenModal: (state, action) => {
      state.openModal = action.payload;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setEmailID: (state, action) => {
      state.emailID = action.payload;
    },
  },
});

export const { setOpenModal, setUser, setEmailID } = appSlicer.actions;
export default appSlicer.reducer;
