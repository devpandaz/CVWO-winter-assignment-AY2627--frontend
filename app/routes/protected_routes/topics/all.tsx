import { API_BASE_URL } from "~/lib/constants";
import type { Route } from "./+types/all";
import axios, { type AxiosResponse } from "axios";
import { Form, redirect, useFetcher } from "react-router";
import { store } from "~/store";
import { refreshAccessToken } from "~/lib/utils";
import { signOut, updateAccessToken } from "~/features/user/userSlice";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  try {
    // to be continued: transform this to typescript types and put inside AxiosResponse
    // just use some online tool
    // [
    //   {
    //     name: "Sport",
    //     displayName: "Sport",
    //     description: "sport topic desc",
    //     createdAt: "2026-12-16T14:09:57.26774+08:00",
    //     updatedAt: "2026-12-16T14:09:57.26774+08:00",
    //     deletedAt: null,
    //     moderators: null,
    //     posts: null,
    //     followers: null,
    //     bannedUsers: null,
    //   },
    // ];

    const response: AxiosResponse<{}> = await axios.get(
      `${API_BASE_URL}/topics/`,
      {
        headers: {
          Authorization: `Bearer ${store.getState().user!.accessToken}`,
        },
        redact: ["authorization"],
      },
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError<string>(error)) {
      if (error.status == 401) {
        // Unauthorized
        if (error.response?.data.trim() == "token is expired") {
          try {
            // access token have expired, "token is expired" error is returned from Golang backend jwtauth middleware
            // so we try to refresh the access token,
            // and update Redux state for access token
            store.dispatch(updateAccessToken(await refreshAccessToken()));

            console.log("refreshed access token");
            // and then try the request again
            const response: AxiosResponse<{}> = await axios.get(
              `${API_BASE_URL}/topics/`,
              {
                headers: {
                  Authorization: `Bearer ${store.getState().user!.accessToken}`,
                },
                redact: ["authorization"],
              },
            );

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
      } else {
        throw error;
      }
    } else {
      throw error;
    }
  }
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Product({ loaderData }: Route.ComponentProps) {
  console.log(loaderData);
  //   const { name, description } = loaderData;
  return (
    <div>
      {/* <h1>{name}</h1> */}
      {/* <p>{description}</p> */}
    </div>
  );
}
