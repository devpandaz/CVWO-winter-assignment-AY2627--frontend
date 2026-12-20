import { API_BASE_URL } from "~/lib/constants";
import type { Route } from "./+types/all";
import axios, { type AxiosResponse } from "axios";
import { redirect, useFetcher } from "react-router";
import { store } from "~/store";
import { refreshAccessToken } from "~/lib/utils";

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
          Authorization: `Bearer ${store.getState().user.accessToken}`,
        },
        redact: ["authorization"],
      },
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError<string>(error)) {

      console.log(error.response?.data);
      // continue: if access token is expired, refresh it, then retry same request, if fails again go sign in page
      // already implemented below, but the IF branch is somehow not reached, debug...
      // after done debug MUST set back AccessTokenTTL in golang backend back to 15 minutes! (it is currently 0.5 mins for debug purpose)

      if (error.response?.data == "token is expired") {

        console.log("no?");

        // access token have expired, "token is expired" error is returned from Go jwtauth middleware
        // so we try to refresh the access token
        refreshAccessToken();
        // and then try the request again
        try {
          const response: AxiosResponse<{}> = await axios.get(
            `${API_BASE_URL}/topics/`,
            {
              headers: {
                Authorization: `Bearer ${store.getState().user.accessToken}`,
              },
              redact: ["authorization"],
            },
          );

          return response.data;
        } catch {
          // still cannot, ask user sign in again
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
