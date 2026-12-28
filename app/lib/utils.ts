import axios, { type AxiosResponse } from "axios";
import { redirect } from "react-router";
import { updateAccessToken } from "~/features/user/userSlice";
import { API_BASE_URL } from "~/lib/constants";
import { store } from "~/store";

export async function refreshAccessToken() {
    try {
        // browser attaches refresh_token cookie if available
        const response: AxiosResponse<{ status: string; newAccessToken: string }> =
            await axios.get(`${API_BASE_URL}/auth/refresh-access-token`, {
                withCredentials: true,
            });

        return response.data.newAccessToken // returns new access token
    } catch (error) {
        // refresh_token cookie is absent,
        // or refresh_token is invalid or expired,
        // or refresh_token is not found in db, or revoked or expired in db
        throw error
    }
}
export async function fetchResource<T>(method: "get" | "post", uri: string, postBody?: any) {
    function getResource() {
        return axios.get(
            `${API_BASE_URL}${uri}`,
            {
                headers: {
                    Authorization: `Bearer ${store.getState().user!.accessToken}`,
                },
                redact: ["authorization"],
            },
        )
    }
    function postResource() {
        if (postBody === undefined) {
            throw new Error("body missing for POST request")
        }
        return axios.post(
            `${API_BASE_URL}${uri}`,
            postBody,
            {
                headers: {
                    Authorization: `Bearer ${store.getState().user!.accessToken}`,
                },
                redact: ["authorization"],
            },
        )
    }
    try {
        const response: AxiosResponse<T> = await (method == "get" ? getResource() : postResource());

        return response.data;
    } catch (error) {
        if (axios.isAxiosError<string>(error)) {
            if (error.status == 401) {
                // Unauthorized
                try {
                    if (error.response?.data.trim() == "token is expired") {
                        try {
                            // access token have expired, "token is expired" error is returned from Golang backend jwtauth middleware
                            // so we try to refresh the access token,
                            // and update Redux state for access token
                            store.dispatch(updateAccessToken(await refreshAccessToken()));

                            console.log("refreshed access token");
                            // and then try the request again
                            const response: AxiosResponse<T> = await (method == "get" ? getResource() : postResource());

                            return response.data;
                        } catch {
                            console.error(error);
                            // either refreshAccessToken() failed, or after refreshing access token the original request still fails
                            // so we ask user sign in again
                            return redirect("/auth/sign-in");
                        }
                    } else {
                        return redirect("/auth/sign-in");
                    }
                } catch {
                    throw error
                }
            } else {
                throw error;
            }
        } else {
            throw error;
        }
    }
}
