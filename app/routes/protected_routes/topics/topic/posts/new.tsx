import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import React from "react";
import type { Route } from "./+types/new";
import WysiwygEditor from "../../../../../components/wysiwyg/editor";
import axios from "axios";
import { topicContext } from "../context";
import type { Post } from "~/lib/types";
import { redirect, useFetcher } from "react-router";
import { Stack, TextField } from "@mui/material";
import { fetchResource } from "~/lib/utils";
import type { RichTextEditorRef } from "mui-tiptap";

export async function clientAction({
  params,
  request,
  context,
}: Route.ClientActionArgs) {
  let formData = await request.formData();
  let postTitle = formData.get("postTitle");
  let postBody = formData.get("postBody");

  const topic = context.get(topicContext);

  try {
    const post = (await fetchResource<Post>(
      "post",
      `/topics/${topic.name}/posts/new`,
      {
        title: postTitle,
        body: postBody,
      },
    )) as Post;
    return redirect(`/topics/${topic.name}/posts/${post.ID}`);
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}

export async function clientLoader({
  params,
  context,
}: Route.ClientLoaderArgs) {
  return context.get(topicContext);
}

export function meta({loaderData}: Route.MetaArgs) {
  if (!loaderData) return

  const topic = loaderData;

  return [
    { title: `New Post - ${topic.displayName}` },
    {
      name: "description",
      content: `New Post - ${topic.displayName}`,
    },
  ];
}

export default function NewPost({
  params,
  loaderData: topic,
}: Route.ComponentProps) {
  const rteRef = React.useRef<RichTextEditorRef>(null);

  let fetcher = useFetcher<typeof clientAction>();

  const [postTitle, setPostTitle] = React.useState("");

  function onPost() {
    fetcher.submit(
      { postTitle, postBody: rteRef.current?.editor?.getHTML()! },
      { action: `/topics/${topic.name}/posts/new`, method: "post" },
    );
  }
  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5" gutterBottom>
        New Post
      </Typography>
      <Stack spacing={2}>
        <TextField
          id="outlined-basic"
          label="Title"
          variant="outlined"
          name="postTitle"
          required
          value={postTitle}
          onChange={(e) => setPostTitle(e.target.value)}
        />
        <WysiwygEditor
          rteRef={rteRef}
          placeholder="Add your post body here..."
        />
        <Button variant="contained" onClick={onPost} disabled={postTitle == ""}>
          Post
        </Button>
        {fetcher.data?.error && (
          <Typography variant="subtitle1" sx={{ color: "red" }}>
            {fetcher.data?.error}
          </Typography>
        )}
      </Stack>
    </Box>
  );
}
