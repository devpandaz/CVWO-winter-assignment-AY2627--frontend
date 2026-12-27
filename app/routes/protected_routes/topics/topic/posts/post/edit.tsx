import * as React from "react";
import { Form, redirect, useFetcher } from "react-router";
import type { Route } from "./+types/edit";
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
import type { Post, Topic } from "~/lib/types";
import { topicContext } from "../../context";
import { fetchResource } from "~/lib/utils";
import { Box } from "@mui/material";
import WysiwygEditor from "../../../../../../components/wysiwyg/editor";
import type { RichTextEditorRef } from "mui-tiptap";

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
    )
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
  const post = await fetchResource<Post>(
    "get",
    `/topics/${params.topicName}/posts/${params.postID}`,
  );
  return { post: post as Post, topic: context.get(topicContext) };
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
    <Box component="main" sx={{ p: 3, maxWidth: 1207, margin: "0 auto" }}>
      <p>Edit Post</p>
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
    </Box>
  );
}
