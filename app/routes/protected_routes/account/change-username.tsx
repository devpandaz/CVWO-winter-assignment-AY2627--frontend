import {
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Stack,
  TextField,
} from "@mui/material";
import Typography from "@mui/material/Typography";
import { Form } from "react-router";
import * as React from "react";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import type { Route } from "./+types/change-password";
import axios from "axios";
import { fetchResource } from "~/lib/utils";
import { useAppSelector } from "~/hooks";
import { updateUsername } from "~/features/user/userSlice";
import { store } from "~/store";

export async function clientAction({ request }: Route.ClientActionArgs) {
  let formData = await request.formData();
  let newUsername = formData.get("newUsername");

  try {
    const response = (await fetchResource("post", `/auth/change-username`, {
      newUsername,
    })) as { newUsername: string };

    store.dispatch(updateUsername(response.newUsername));

    return { success: true };
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}

export function meta({loaderData}: Route.MetaArgs) {
  return [
    { title: `Change username` },
    {
      name: "description",
      content: `Change username`,
    },
  ];
}

export default function ChangeUsername({ actionData }: Route.ComponentProps) {
  const currentUser = useAppSelector((state) => state.user);
  return (
    <>
      <h1>Change Username</h1>
      <Form method="post">
        <Stack spacing={2}>
          <TextField
            id="outlined-basic"
            label="Username"
            variant="outlined"
            name="newUsername"
            defaultValue={currentUser?.username}
          />
          <Button variant="contained" type="submit">
            Change Username
          </Button>
          {actionData?.error && (
            <Typography variant="subtitle1" sx={{ color: "red" }}>
              {actionData.error}
            </Typography>
          )}
          {actionData?.success && (
            <Typography variant="subtitle1" sx={{ color: "green" }}>
              Your username has been changed.
            </Typography>
          )}
        </Stack>
      </Form>
    </>
  );
}
