import { API_BASE_URL } from "~/lib/constants";
import type { Route } from "./+types/all";
import axios, { type AxiosResponse } from "axios";
import { useFetcher } from "react-router";
import { store } from "~/store";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  try {

// to be continued: transform this to typescript types and put inside AxiosResponse
// just use some online tool
[
    {
        "name": "Sport",
        "displayName": "Sport",
        "description": "sport topic desc",
        "createdAt": "2026-12-16T14:09:57.26774+08:00",
        "updatedAt": "2026-12-16T14:09:57.26774+08:00",
        "deletedAt": null,
        "moderators": null,
        "posts": null,
        "followers": null,
        "bannedUsers": null
    }
]

    const response : AxiosResponse<{  }> = await axios.get(`${API_BASE_URL}/topics/`, {
      headers: { Authorization: `Bearer ${store.getState().user.accessToken}` },
      redact: ["authorization"],
    });

    return response.data;

  } catch (error) {
    console.error(error);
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
