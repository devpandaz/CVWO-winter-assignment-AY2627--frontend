import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from "../../store"

// Define a type for the slice state
export interface UserState {
  username: string
  accessToken: string
}

export type AuthState = UserState | null

// Define the initial state using that type
const initialState = null as AuthState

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
      state!.accessToken = action.payload
    },
    updateUsername: (state, action: PayloadAction<string>) => {
      state!.username = action.payload
    },
    signIn: (state, action: PayloadAction<{ username: string, accessToken: string }>) => {
      return {
        username: action.payload.username,
        accessToken: action.payload.accessToken,
      }
    },
    signOut: (state) => {
      return null
    },
  }
})

// Action creators are generated for each case reducer function
export const { updateAccessToken, updateUsername, signIn, signOut } = userSlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectCurrentUser = (state: RootState) => state.user

export default userSlice.reducer