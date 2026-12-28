import type { TopicModerator, Permission, } from "~/lib/types";
import type { clientAction } from "../routes/protected_routes/topics/topic/moderators/edit";
import { Button, } from "@mui/material";
import { checkUserCanModerate } from "../routes/protected_routes/topics/topic/moderators/utils";
import { useFetcher } from "react-router";
import { MODERATOR_PERMISSIONS } from "~/lib/constants";
import * as React from "react";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import IconButton from "@mui/material/IconButton";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import FormControl from "@mui/material/FormControl";

export type PermissionsCheckboxState = {
  [name in Permission["name"]]: boolean;
};
export function ModeratorPermissionsCheckboxes({initialCheckedPermissions: checkedPermissions}: {
  initialCheckedPermissions: Permission[],
}) {
  function getInitialState() {
    const initialState: PermissionsCheckboxState = {
      Everything: false,
      // Followers: false,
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

export function TopicModerator({
  moderator,
  topicName,
  onlyOneEverythingModeratorLeft,
}: {
  moderator: TopicModerator;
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
        <ListItemText
          primary={moderator.user.name}
          secondary={moderator.permissions.map((p) => p.name).join(", ")}
        />
      </ListItem>
    </React.Fragment>
  );
}