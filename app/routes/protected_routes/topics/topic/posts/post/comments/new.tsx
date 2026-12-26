import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import CloseIcon from "@mui/icons-material/Close";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import React, { useCallback, useMemo, useState } from "react";
import type { Route } from "./+types/new";
import { API_BASE_URL } from "~/lib/constants";
import axios, { type AxiosResponse } from "axios";
import { topicContext } from "../../../context";
import type { Post, Topic } from "~/lib/types";
import { store } from "~/store";
import { Form, redirect, useFetcher } from "react-router";
import { TextField } from "@mui/material";
import { fetchResource } from "~/lib/utils";

export async function clientAction({
  params,
  request,
  context,
}: Route.ClientActionArgs) {
  let formData = await request.formData();
  let commentBody = formData.get("commentBody");
  let commentPath = formData.get("commentPath");

  const topic = context.get(topicContext);
      console.log(`${API_BASE_URL}/topics/${topic.name}/posts/${params.postID}/comments/new`)

  try {
    await fetchResource(
      "post",
      `/topics/${topic.name}/posts/${params.postID}/comments/new`,
      {
        body: commentBody,
        path: commentPath
      },
    );
    return {success: true}
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}
