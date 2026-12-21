import { API_BASE_URL } from "~/lib/constants";
import type { Route } from "./+types/all";
import axios, { type AxiosResponse } from "axios";
import { Form, redirect, useFetcher } from "react-router";
import { store } from "~/store";
import { refreshAccessToken } from "~/lib/utils";
import { signOut, updateAccessToken } from "~/features/user/userSlice";
import { Box, Card, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import type { Topic } from "~/lib/types";
import Fab from "@mui/material/Fab";
import AddIcon from '@mui/icons-material/Add';

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  try {
    const response: AxiosResponse<Topic[]> = await axios.get(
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
            const response: AxiosResponse<Topic[]> = await axios.get(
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

export default function Topics({ loaderData: topics }: Route.ComponentProps) {
  return (
    <>
      {topics.map((topic) => (
        <Box key={topic.name} sx={{ minWidth: 275 }}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h5" component="div">
                {topic.name}
              </Typography>
              <Typography sx={{ color: "text.secondary" }}>
                {topic.description}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      ))}
      <Fab variant="extended" color="primary" sx={{position: "fixed", bottom: 16, right: 16}}>
        <AddIcon sx={{ mr: 1 }} />
        New Topic
      </Fab>
    </>
  );
}
