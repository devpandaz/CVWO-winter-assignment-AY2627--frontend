import type { Moderator, Permission, Topic } from "~/lib/types";
import type { clientAction } from "../routes/protected_routes/topics/topic/moderators/edit";
import { fetchResource } from "~/lib/utils";
import type { Route } from "../routes/protected_routes/topics/topic/moderators/+types/list";
import { Box, Button, ButtonGroup, Card } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { checkUserCanModerate } from "../routes/protected_routes/topics/topic/moderators/utils";
import { ViewTransition } from "react";
import { Form, Link, NavLink, Outlet, useFetcher } from "react-router";
import axios from "axios";
import { API_BASE_URL, MODERATOR_PERMISSIONS } from "~/lib/constants";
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
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import FormLabel from "@mui/material/FormLabel";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";

export type PermissionsCheckboxState = {
  [name in Permission["name"]]: boolean;
};
export function ModeratorPermissionsCheckboxes({initialCheckedPermissions: checkedPermissions}: {
  initialCheckedPermissions: Permission[],
}) {
  function getInitialState() {
    const initialState: PermissionsCheckboxState = {
      Everything: false,
      Followers: false,
      Config: false,
      "Posts & Comments": false,
    };
    if (checkedPermissions.some((p) => p.name == "Everything")) {
      MODERATOR_PERMISSIONS.forEach((p) => {
        initialState[p.name] = true;
      });
    } else {
      checkedPermissions.forEach((p) => {
        initialState[p.name] = true;
      });
    }
    return initialState;
  }
  const [permissionsCheckboxState, setPermissionsCheckboxState] =
    React.useState(getInitialState());

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const permissionName = event.target.name as Permission["name"];
    if (permissionName == "Everything") {
      MODERATOR_PERMISSIONS.forEach((p) => {
        setPermissionsCheckboxState((state) => ({
          ...state,
          [p.name]: event.target.checked,
        }));
      });
    } else {
      setPermissionsCheckboxState((state) => ({
        ...state,
        [permissionName]: event.target.checked,
      }));
      if (!event.target.checked) {
        setPermissionsCheckboxState((state) => ({
          ...state,
          Everything: false,
        }));
      }
    }
  };
  return (
    <FormControl required sx={{ m: 3 }} component="fieldset" variant="standard">
      {/* <FormLabel component="legend">
                Edit Permissions of {moderator.user.name}
              </FormLabel> */}
      <FormGroup>
        {MODERATOR_PERMISSIONS.map((p) => (
          <>
            <FormControlLabel
              control={
                <Checkbox
                  checked={permissionsCheckboxState[p.name]}
                  onChange={handleChange}
                  name={p.name}
                />
              }
              label={p.name}
            />
            {p.description}
          </>
        ))}
      </FormGroup>
      {/* <FormHelperText>Be careful</FormHelperText> */}
    </FormControl>
  );
}

export function Moderator({
  moderator,
  topicName,
  onlyOneEverythingModeratorLeft,
}: {
  moderator: Moderator;
  topicName: string;
  onlyOneEverythingModeratorLeft: boolean;
}) {
  let fetcher = useFetcher<typeof clientAction>();

  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    fetcher.reset();
  };

  React.useEffect(() => {
    if (open) {
      if (fetcher.data?.success) {
        // no error, form submit successful, close dialog
        handleClose();
      }
    }
  }, [open, fetcher.data]);

  const userCanModerate = checkUserCanModerate(moderator.permissions);

  return (
    <React.Fragment key={moderator.user.ID}>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Edit Permissions of {moderator.user.name}</DialogTitle>
        <DialogContent>
          {/* <DialogContentText>
          </DialogContentText> */}
          <fetcher.Form
            id="edit-form"
            action={`/topics/${topicName}/moderators/edit`}
            method="post"
          >
            <input
              hidden
              readOnly
              name="moderatorUID"
              value={moderator.user.ID}
            />
            {
              <ModeratorPermissionsCheckboxes
                initialCheckedPermissions={moderator.permissions}
              />
            }
            {fetcher.data?.error && (
              <p style={{ color: "red" }}>{fetcher.data.error}</p>
            )}
          </fetcher.Form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" form="edit-form">
            Edit
          </Button>
        </DialogActions>
      </Dialog>
      <ListItem
        secondaryAction={
          <>
            <IconButton
              edge="end"
              aria-label="edit"
              onClick={handleClickOpen}
              disabled={
                userCanModerate("Everything") && onlyOneEverythingModeratorLeft
              }
            >
              <EditIcon />
            </IconButton>
            <IconButton
              edge="end"
              aria-label="delete"
              onClick={() => {
                fetcher.submit(
                  { moderatorUID: moderator.user.ID },
                  {
                    action: `/topics/${topicName}/moderators/delete`,
                    method: "post",
                  },
                );
              }}
              disabled={
                userCanModerate("Everything") && onlyOneEverythingModeratorLeft
              }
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
    </React.Fragment>
  );
}