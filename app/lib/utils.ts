import { Outlet, redirect } from "react-router";
import { store } from "~/store";
import axios, { type AxiosResponse } from "axios";
import { API_BASE_URL } from "~/lib/constants";
import { updateAccessToken } from "~/features/user/userSlice";

export async function refreshAccessToken() {
  try {
    // browser attaches refresh_token cookie if available
    const response: AxiosResponse<{ status: string; newAccessToken: string }> =
      await axios.get(`${API_BASE_URL}/auth/refresh-access-token`, {
        withCredentials: true,
      });

    // update Redux state
    store.dispatch(updateAccessToken(response.data.newAccessToken));

  } catch (error) {
    // refresh_token cookie is absent,
    // or refresh_token is invalid or expired,
    // or refresh_token is not found in db, or revoked or expired in db
    throw redirect("/auth/sign-in");
  }
}