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
import { topicContext } from "../../../../context";
import { fetchResource } from "~/lib/utils";
import { Box } from "@mui/material";

export async function clientAction({
  params,
  request,
  context,
}: Route.ClientActionArgs) {
  let formData = await request.formData();
  let newCommentBody = formData.get("newCommentBody");

  const topic = context.get(topicContext);

  try {
    await fetchResource(
      "post",
      `/topics/${topic.name}/posts/${params.postID}/comments/${params.commentID}/edit`,
      {
        body: newCommentBody,
      },
    );
    return { success: true };
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}
