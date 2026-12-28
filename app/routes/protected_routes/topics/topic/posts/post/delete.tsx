import * as React from "react";
import { Form, redirect, useFetcher } from "react-router";
import type { Route } from "./+types/delete";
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

export async function clientAction({
  request,
  params,
}: Route.ClientActionArgs) {

  try {
    let formData = await request.formData();
    let fromPath = formData.get("fromPath") as string

    await fetchResource(
      "post",
      `/topics/${params.topicName}/posts/${params.postID}/delete`,
      {},
    );

    if (fromPath.includes("topic")) {
      // we came from topic view, redirect back to list of posts for that topic after deleting
      return redirect(`/topics/${params.topicName}/posts`);
    } else {
      // we came from profile view (i.e. created/upvoted/downvoted posts), redirect back to list of posts for that user profile
      return redirect(`/user/${store.getState().user?.username}/${fromPath.slice(fromPath.lastIndexOf("/"))}`);
    }
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}
