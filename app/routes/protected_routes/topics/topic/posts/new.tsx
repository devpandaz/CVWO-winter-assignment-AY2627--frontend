
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import React from "react";
import type { Route } from "./+types/new";
import WysiwygEditor from "../../../../../components/wysiwyg/editor";
import axios from "axios";
import { topicContext } from "../context";
import type { Post, } from "~/lib/types";
import { redirect, useFetcher } from "react-router";
import { TextField } from "@mui/material";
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
    const post = await fetchResource<Post>(
      "post",
      `/topics/${topic.name}/posts/new`,
      {
        title: postTitle,
        body: postBody,
      },
    ) as Post;
    return redirect(`/topics/${topic.name}/posts/${post.ID}`)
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

export default function NewPost({
  params,
  loaderData: topic,
}: Route.ComponentProps) {
      const rteRef = React.useRef<RichTextEditorRef>(null);

  let fetcher = useFetcher();

  const [postTitle, setPostTitle] = React.useState("");

  function onPost() {
    fetcher.submit(
      { postTitle, postBody: rteRef.current?.editor?.getHTML()! },
      { action: `/topics/${topic.name}/posts/new`, method: "post" },
    );
  }
  return (
    <Box component="main" sx={{ p: 3, maxWidth: 1207, margin: "0 auto" }}>
      <p>New Post</p>
      <TextField
        id="outlined-basic"
        label="Title"
        variant="outlined"
        name="postTitle"
        required
        value={postTitle}
        onChange={(e) => setPostTitle(e.target.value)}
      />
        <WysiwygEditor rteRef={rteRef} placeholder="Add your post body here..." />
      <Button variant="contained" onClick={onPost} disabled={postTitle == ""}>
        Post
      </Button>
      {fetcher.data?.error && (
        <p style={{ color: "red" }}>{fetcher.data.error}</p>
      )}
    </Box>
  );
}
