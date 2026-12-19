import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from "../../store"

// Define a type for the slice state
export interface UserState {
  accessToken: string | null
}

// Define the initial state using that type
const initialState: UserState = {
  accessToken: null
}

export const userSlice = createSlice({
  name: 'user',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    // increment: state => {
    //   // Redux Toolkit allows us to write "mutating" logic in reducers. It
    //   // doesn't actually mutate the state because it uses the Immer library,
    //   // which detects changes to a "draft state" and produces a brand new
    //   // immutable state based off those changes.
    //   // Also, no return statement is required from these functions.
    //   state.jwt += 1
    // },
    // Use the PayloadAction type to declare the contents of `action.payload`
    updateAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload
    }
  }
})

// Action creators are generated for each case reducer function
export const { updateAccessToken } = userSlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectAccessToken = (state: RootState) => state.user.accessToken

export default userSlice.reducer