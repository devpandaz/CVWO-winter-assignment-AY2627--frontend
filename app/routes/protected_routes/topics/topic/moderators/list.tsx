import type {
  Moderator as ModeratorType,
  Permission,
  Topic,
} from "~/lib/types";
import Moderator from "./moderator";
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

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const moderators = await fetchResource<ModeratorType[]>(
    "get",
    `/topics/${params.name}/moderators`,
  );
  return moderators;
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Moderators({
  params,
  loaderData: moderators,
}: Route.ComponentProps) {
  return (
    <Grid
      size={{
        xs: 12,
        md: 6,
      }}
    >
      <Typography sx={{ mt: 4, mb: 2 }} variant="h6" component="div">
        Moderators
      </Typography>
      <List>
        {moderators.map((moderator) => (
          <Moderator topicName={params.name} moderator={moderator} />
        ))}
      </List>
    </Grid>
  );
}
