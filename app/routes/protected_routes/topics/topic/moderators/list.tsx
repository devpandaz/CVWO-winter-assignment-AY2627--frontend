import TextField from "@mui/material/TextField";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import type { TopicModerator as ModeratorType } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/list";
import { Box, Button, Stack } from "@mui/material";
import { redirect, useFetcher } from "react-router";
import axios from "axios";
import * as React from "react";
import List from "@mui/material/List";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { checkUserCanModerate } from "./utils";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { topicContext } from "../context";
import {
  TopicModerator,
  ModeratorPermissionsCheckboxes,
} from "../../../../../components/moderator";

export async function clientLoader({
  params,
  context,
}: Route.ClientLoaderArgs) {
  const topic = context.get(topicContext);
  if (!checkUserCanModerate(topic.moderationsByCurrentUser)("Config")) {
    return redirect("/topics");
  }
  try {
    const moderators = (await fetchResource<ModeratorType[]>(
      "get",
      `/topics/${params.topicName}/moderators`,
    )) as ModeratorType[];

    // put "Everything" moderators above on top
    moderators.sort((m1, m2) => {
      const m1HasEverything = m1.permissions.some(
        (p) => p.name == "Everything",
      );
      const m2HasEverything = m2.permissions.some(
        (p) => p.name == "Everything",
      );
      if (m1HasEverything && !m2HasEverything) {
        // m1 above m2
        return -1;
      } else if (!m1HasEverything && m2HasEverything) {
        // m2 above m1
        return 1;
      } else {
        // both Everything or both not Everything, then no specific order of m1 and m2
        return 0;
      }
    });
    // =====

    return {
      moderators: moderators as ModeratorType[],
      topic: context.get(topicContext),
    };
  } catch (error) {
    if (axios.isAxiosError<string>(error)) {
      if (error.status == 401) {
        // Unauthorized
        return redirect("/");
      }
    } else {
      throw error;
    }
  }
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return;

  const { topic } = loaderData;

  return [
    { title: `Moderators - ${topic.displayName}` },
    {
      name: "description",
      content: `Moderators - ${topic.displayName}`,
    },
  ];
}

export default function TopicModerators({
  params,
  loaderData,
}: Route.ComponentProps) {
  const { moderators, topic } = loaderData!;

  let fetcher = useFetcher();

  const userCanModerate = checkUserCanModerate(topic.moderationsByCurrentUser);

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

  const onlyOneEverythingModeratorLeft =
    moderators.filter((m) => m.permissions.some((p) => p.name == "Everything"))
      .length == 1;

  return (
    <>
      <List>
        {moderators.map((moderator, i) => (
          <TopicModerator
            key={i}
            topicName={params.topicName}
            moderator={moderator}
            onlyOneEverythingModeratorLeft={onlyOneEverythingModeratorLeft}
          />
        ))}
      </List>

      {userCanModerate("Everything") && (
        <>
          <Dialog open={open} onClose={handleClose}>
            <DialogTitle>Add Moderator of {topic.name}</DialogTitle>
            <DialogContent>
              {/* <DialogContentText>
          </DialogContentText> */}
              <fetcher.Form
                id="new-form"
                action={`/topics/${topic.name}/moderators/new`}
                method="post"
              >
                <Stack spacing={2}>
                  <TextField
                    id="outlined-basic"
                    label="Moderator Username"
                    variant="outlined"
                    name="username"
                  />
                  <ModeratorPermissionsCheckboxes
                    initialCheckedPermissions={[]}
                  />
                  {fetcher.data?.error && (
                    <p style={{ color: "red" }}>{fetcher.data.error}</p>
                  )}
                </Stack>
              </fetcher.Form>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose}>Cancel</Button>
              <Button type="submit" form="new-form">
                Add
              </Button>
            </DialogActions>
          </Dialog>
          <Fab
            variant="extended"
            color="primary"
            // sx={{ position: "fixed", bottom: 16, right: 16 }}
            onClick={handleClickOpen}
            sx={{ position: "fixed", bottom: 30, right: 30 }}
          >
            <AddIcon sx={{ mr: 1 }} />
            Add Moderator
          </Fab>
        </>
      )}
    </>
  );
}
