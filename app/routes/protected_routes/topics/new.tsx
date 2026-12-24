import * as React from "react";
import { Form, redirect } from "react-router";
import type { Route } from "./+types/new";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import axios, { type AxiosResponse } from "axios";
import { API_BASE_URL } from "~/lib/constants";
import { signIn, updateAccessToken } from "~/features/user/userSlice";

import { useAppDispatch } from "~/hooks";
import { useNavigate } from "react-router";
import { store } from "~/store";
import type { Topic } from "~/lib/types";

export async function clientAction({ request }: Route.ClientActionArgs) {
  let formData = await request.formData();
  let name = formData.get("name");
  let displayName = formData.get("displayName");
  let description = formData.get("description");

  try {
    const response: AxiosResponse<Topic> = await axios.post(
      `${API_BASE_URL}/topics/new`,
      {
        name,
        displayName,
        description,
      },
      {
        headers: {
          Authorization: `Bearer ${store.getState().user!.accessToken}`,
        },
        redact: ["authorization"],
      },
    );

    return redirect(`/topics/${response.data.name}`);
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}

export default function NewTopic({ actionData }: Route.ComponentProps) {
  return (
    <>
      <h1>New Topic</h1>
      <Form method="post">
        <TextField
          id="outlined-basic"
          label="Name"
          variant="outlined"
          name="name"
        />
        <TextField
          id="outlined-basic"
          label="Display Name"
          variant="outlined"
          name="displayName"
        />
        <TextField
          id="outlined-basic"
          label="Description"
          variant="outlined"
          name="description"
          multiline
          rows={4}
        />
        <Button variant="contained" type="submit">
          Submit
        </Button>
        {actionData && <p>{actionData.error}</p>}
      </Form>
    </>
  );
}
