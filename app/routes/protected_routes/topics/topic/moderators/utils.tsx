import type { Permission, Topic } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import { Box, Button, ButtonGroup, Card, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { ViewTransition } from "react";
import { Form, Link, NavLink, Outlet, useFetcher } from "react-router";
import axios from "axios";
import { API_BASE_URL } from "~/lib/constants";

export function checkUserCanModerate(
  userPermissions: Permission[] | null,
): (what: Permission["name"]) => boolean {
  return (what: Permission["name"]) => {
    if (userPermissions === null) {
      return false;
    }
    if (
      userPermissions.length == 1 &&
      userPermissions[0].name == "Everything"
    ) {
      return true;
    }
    return userPermissions.some((m) => m.name == what);
  };
}
