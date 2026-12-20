import { Outlet, redirect } from "react-router";
import type { Route } from "./+types/layout";
import { store } from "~/store";
import axios, { type AxiosResponse } from "axios";
import { API_BASE_URL } from "~/lib/constants";
import { updateAccessToken } from "~/features/user/userSlice";

// Client-side auth middleware
const authMiddleware: Route.ClientMiddlewareFunction = async (
  { request, context },
  next,
) => {
  if (store.getState().user.accessToken) {
    await next();
    return; // has access token, client can access protected routes
  }

  // no access token, tries to refresh access token
  try {
    // browser attaches refresh_token cookie if available
    const response: AxiosResponse<{ status: string; newAccessToken: string }> =
      await axios.get(`${API_BASE_URL}/auth/refresh-access-token`, {
        withCredentials: true,
      });

    // update Redux state
    store.dispatch(updateAccessToken(response.data.newAccessToken));

    await next();
  } catch (error) {
    // refresh_token cookie is absent,
    // or refresh_token is invalid or expired,
    // or refresh_token is not found in db, or revoked or expired in db
    throw redirect("/auth/sign-in");
  }
};

export const clientMiddleware: Route.ClientMiddlewareFunction[] = [
  authMiddleware,
];

export default function ProtectedRoutesLayout() {
  // this layout file/route engulf all PROTECTED ROUTES, so will run authMiddleware
  return <Outlet />;
}
