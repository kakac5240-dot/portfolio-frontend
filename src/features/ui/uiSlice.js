import { createSlice } from '@reduxjs/toolkit';

// État de l'interface : menu mobile et fenêtre de contact
const uiSlice = createSlice({
  name: 'ui',
  initialState: { menuOpen: false, contactOpen: false },
  reducers: {
    toggleMenu: (state) => {
      state.menuOpen = !state.menuOpen;
    },
    closeMenu: (state) => {
      state.menuOpen = false;
    },
    openContact: (state) => {
      state.contactOpen = true;
      state.menuOpen = false;
    },
    closeContact: (state) => {
      state.contactOpen = false;
    },
  },
});

export const { toggleMenu, closeMenu, openContact, closeContact } = uiSlice.actions;
export default uiSlice.reducer;
