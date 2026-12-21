import axios, { type AxiosResponse } from "axios";
import { API_BASE_URL } from "~/lib/constants";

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