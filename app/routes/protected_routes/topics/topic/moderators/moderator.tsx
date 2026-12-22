import type {  Moderator, Permission, Topic } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/list";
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
import EditIcon from "@mui/icons-material/Edit";
import { store } from "~/store";

export default function Moderator({moderator, topicName}: {moderator: Moderator, topicName: string}) {
  let fetcher = useFetcher();
  return (
    <ListItem
      key={moderator.user.id}
      secondaryAction={
        <>
          <IconButton
            edge="end"
            aria-label="edit"
            onClick={() => {
                // continue: use form dialog and checkboxes to edit moderator permissions
                // https://mui.com/material-ui/react-dialog/#form-dialogs
                // only "Everything" moderator can edit moderator permissions (including self)
                // UI similar to reddit's
                // FAST! time is running out. But don panic, think clearly!

            //   fetcher.submit(
            //     { uid: moderator.user.id },
            //     {
            //       action: `/topics/${topicName}/moderators/delete`,
            //       method: "post",
            //     },
            //   );
            }}
          >
            <EditIcon />
          </IconButton>
          <IconButton
            edge="end"
            aria-label="delete"
            onClick={() => {
              fetcher.submit(
                { uid: moderator.user.id },
                {
                  action: `/topics/${topicName}/moderators/delete`,
                  method: "post",
                },
              );
            }}
          >
            <DeleteIcon />
          </IconButton>
        </>
      }
    >
      {/* <ListItemAvatar>
              <Avatar>
                <FolderIcon />
              </Avatar>
            </ListItemAvatar> */}
      <ListItemText
        primary={moderator.user.name}
        secondary={moderator.permissions.map((p) => p.name).join(", ")}
      />
    </ListItem>
  );
}
