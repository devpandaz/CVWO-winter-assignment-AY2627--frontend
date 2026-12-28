
import { Form, redirect } from "react-router";
import type { Route } from "./+types/new";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

import axios from "axios";
import type { Topic } from "~/lib/types";
import { fetchResource } from "~/lib/utils";

export async function clientAction({ request }: Route.ClientActionArgs) {
  let formData = await request.formData();
  let name = formData.get("name");
  let displayName = formData.get("displayName");
  let description = formData.get("description");

  try {
    const topic = await fetchResource<Topic>(
      "post",
      `/topics/new`,
      {
        name,
        displayName,
        description,
      },
    ) as Topic;

    return redirect(`/topics/${topic.name}`);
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
