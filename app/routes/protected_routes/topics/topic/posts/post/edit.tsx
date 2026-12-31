import * as React from "react";
import { redirect, useFetcher } from "react-router";
import type { Route } from "./+types/edit";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

import axios from "axios";
import type { Post } from "~/lib/types";
import { topicContext } from "../../context";
import { fetchResource } from "~/lib/utils";
import { Box, Stack } from "@mui/material";
import WysiwygEditor from "../../../../../../components/wysiwyg/editor";
import type { RichTextEditorRef } from "mui-tiptap";
import { store } from "~/store";

export async function clientAction({
  params,
  request,
  context,
}: Route.ClientActionArgs) {
  let formData = await request.formData();
  let newPostTitle = formData.get("newPostTitle");
  let newPostBody = formData.get("newPostBody");

  const topic = context.get(topicContext);

  try {
    await fetchResource(
      "post",
      `/topics/${topic.name}/posts/${params.postID}/edit`,
      {
        title: newPostTitle,
        body: newPostBody,
      },
    );
    return redirect(`/topics/${topic.name}/posts/${params.postID}`);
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
  const post = await fetchResource(
    "get",
    `/topics/${params.topicName}/posts/${params.postID}`,
  ) as Post;
  if (post.userID === null) {
    // post has already been deleted, cannot edit
    return redirect(`/topics/${params.topicName}/posts/${params.postID}`)
  }
  if (post.user.name != store.getState().user?.username) {
    // current user is not owner of post, cannot edit
    return redirect(`/topics/${params.topicName}/posts/${params.postID}`)
  }
  return { post: post, topic: context.get(topicContext) };
}

export function meta({loaderData}: Route.MetaArgs) {
  if (!loaderData) return

  const { post, topic } = loaderData;

  return [
    { title: `Edit - ${post.title} - ${topic.displayName}` },
    {
      name: "description",
      content: `Edit - ${post.title} - ${topic.displayName}`,
    },
  ];
}

export default function EditPost({
  loaderData,
  actionData,
}: Route.ComponentProps) {
  const { post, topic } = loaderData;

  let fetcher = useFetcher();

  const [newPostTitle, setNewPostTitle] = React.useState(post.title);
  const rteRef = React.useRef<RichTextEditorRef>(null);

  function onEditPost() {
    fetcher.submit(
      {
        newPostTitle: newPostTitle,
        newPostBody: rteRef.current?.editor?.getHTML()!,
      },
      { action: `/topics/${topic.name}/posts/${post.ID}/edit`, method: "post" },
    );
  }
  return (
    <Box sx={{ my: 2 }}>
      <Typography variant="h5" gutterBottom>
        Edit Post
      </Typography>
      <Stack spacing={2}>
        <TextField
          id="outlined-basic"
          label="Title"
          variant="outlined"
          name="postTitle"
          required
          value={newPostTitle}
          onChange={(e) => setNewPostTitle(e.target.value)}
        />
        <WysiwygEditor
          rteRef={rteRef}
          placeholder="Edit your post body"
          initialContent={post.body}
        />
        <Button
          variant="contained"
          onClick={onEditPost}
          disabled={newPostTitle == ""}
        >
          Save Changes
        </Button>
        {fetcher.data?.error && (
          <p style={{ color: "red" }}>{fetcher.data.error}</p>
        )}
      </Stack>
    </Box>
  );
}
