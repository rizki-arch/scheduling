import { createSlice } from '@reduxjs/toolkit'

export const schedulingSlice = createSlice({
  name: 'schedulingID',
  initialState: {
    value: 'new'
  },
  reducers: {
    setScheduling: (state, action) => {
      state.value = action.payload
    },
    resetScheduling: (state) => {
      state.value = 'new';
    }
  }
})

export const { setScheduling, resetScheduling } = schedulingSlice.actions

export default schedulingSlice.reducer