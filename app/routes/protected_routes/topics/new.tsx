import { Form, redirect } from "react-router";
import type { Route } from "./+types/new";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Stack } from "@mui/material";
import axios from "axios";
import type { Topic } from "~/lib/types";
import { fetchResource } from "~/lib/utils";

export async function clientAction({ request }: Route.ClientActionArgs) {
  let formData = await request.formData();
  let name = formData.get("name");
  let displayName = formData.get("displayName");
  let description = formData.get("description");

  try {
    const topic = (await fetchResource<Topic>("post", `/topics/new`, {
      name,
      displayName,
      description,
    })) as Topic;

    return redirect(`/topics/${topic.name}/posts`);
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
    { title: `New Topic` },
    {
      name: "description",
      content: `New Topic`,
    },
  ];
}

export default function NewTopic({ actionData }: Route.ComponentProps) {
  return (
    <>
      <h1>New Topic</h1>
      <Form method="post">
        <Stack spacing={2}>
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
          {actionData?.error && (
            <Typography variant="subtitle1" sx={{ color: "red" }}>
              {actionData.error}
            </Typography>
          )}
        </Stack>
      </Form>
    </>
  );
}
