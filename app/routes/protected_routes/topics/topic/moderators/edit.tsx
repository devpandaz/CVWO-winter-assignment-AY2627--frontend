import type { TopicModerator, Permission, Topic } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/delete";
import { Box, Button, ButtonGroup, Card } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { ViewTransition } from "react";
import { Form, Link, NavLink, Outlet, useFetcher } from "react-router";
import axios from "axios";
import { API_BASE_URL } from "~/lib/constants";
import * as React from "react";
import { styled } from "@mui/material/styles";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import FolderIcon from "@mui/icons-material/Folder";
import DeleteIcon from "@mui/icons-material/Delete";
import { store } from "~/store";
import type { PermissionsCheckboxState } from "../../../../../components/moderator";

export async function clientAction({
  request,
  params,
}: Route.ClientActionArgs) {
  try {
    let formData = await request.formData();

    let moderatorUID = Number(formData.get("moderatorUID"));
    formData.delete("moderatorUID");

    const checkboxStates: PermissionsCheckboxState = {
      Everything: false,
      Followers: false,
      Config: false,
      "Posts & Comments": false,
    };
    formData.forEach((_, permissionName, __) => {
      checkboxStates[permissionName as Permission["name"]] = true;
    });

    await fetchResource("post", `/topics/${params.topicName}/moderators/edit`, {
      uid: moderatorUID,
      checkboxStates,
    });
    return {success: true}
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}
