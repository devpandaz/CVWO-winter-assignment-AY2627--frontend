import * as React from "react";
import { redirect, useFetcher } from "react-router";
import type { Route } from "./+types/config";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { topicContext } from "./context";
import { Box, Stack } from "@mui/material";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import type { clientAction as editAction } from "./config/edit";
import { checkUserCanModerate } from "./moderators/utils";

export async function clientLoader({
  params,
  context,
}: Route.ClientLoaderArgs) {
  const topic = context.get(topicContext);
  if (!checkUserCanModerate(topic.moderationsByCurrentUser)("Config")) {
    return redirect("/topics");
  }
  return topic;
}

export function meta({loaderData}: Route.MetaArgs) {
  if (!loaderData) return

  const topic = loaderData

  return [
    { title: `Configure - ${topic.displayName}` },
    {
      name: "description",
      content: `Configure - ${topic.displayName}`,
    },
  ];
}

export default function ConfigureTopic({
  loaderData: topic,
  actionData,
}: Route.ComponentProps) {
  const id = React.useId();

  const [expanded, setExpanded] = React.useState<string | false>("panel1");
  const handleChangePanel =
    (panel: string) => (event: React.SyntheticEvent, newExpanded: boolean) => {
      setExpanded(newExpanded ? panel : false);
    };

  const [deleteTopicAlertDialogIsOpen, setDeleteTopicAlertDialogIsOpen] =
    React.useState(false);

  const handleOpenAlertDialog = () => {
    setDeleteTopicAlertDialogIsOpen(true);
  };

  const handleCloseAlertDialog = () => {
    setDeleteTopicAlertDialogIsOpen(false);
    setTopicNameForConfirmation("");
  };

  function handleDeleteTopic() {
    fetcher2.submit(
      {},
      {
        action: `/topics/${topic.name}/config/delete`,
        method: "post",
      },
    );
    handleCloseAlertDialog();
  }

  const [topicNameForDeleteConfirmation, setTopicNameForConfirmation] =
    React.useState("");

  let fetcher1 = useFetcher<typeof editAction>();
  let fetcher2 = useFetcher();

  const userCanModerate = checkUserCanModerate(topic.moderationsByCurrentUser);

  return (
    <Box sx={{ mt: 2 }}>
      <Accordion
        expanded={expanded === "panel1"}
        onChange={handleChangePanel("panel1")}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${id}-panel1-content`}
          id={`${id}-panel1-header`}
        >
          <Typography component="span">Edit Topic Look &amp; Feel</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <fetcher1.Form
            id="edit-form"
            action={`/topics/${topic.name}/config/edit`}
            method="post"
          >
            <Stack direction="column" spacing={3}>
              <TextField
                id="outlined-basic"
                label="Display Name"
                variant="outlined"
                name="displayName"
                defaultValue={topic.displayName}
              />
              <TextField
                id="outlined-basic"
                label="Description"
                variant="outlined"
                name="description"
                multiline
                // rows={4}
                maxRows={7}
                defaultValue={topic.description}
              />
              <Button variant="contained" type="submit">
                Submit
              </Button>
              {fetcher1.data &&
                (fetcher1.data.success ? (
                  <p style={{ color: "green" }}>
                    Topic look and feel updated successfully
                  </p>
                ) : (
                  <p style={{ color: "red" }}>{fetcher1.data.error}</p>
                ))}
            </Stack>
          </fetcher1.Form>
        </AccordionDetails>
      </Accordion>
      {userCanModerate("Everything") && (
        // only "Everything" moderator can delete topic!
        <Accordion
          expanded={expanded === "panel2"}
          onChange={handleChangePanel("panel2")}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`${id}-panel2-content`}
            id={`${id}-panel2-header`}
          >
            <Typography
              component="span"
              sx={{ color: "red", fontWeight: "bold" }}
            >
              Danger Zone
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Button
              variant="contained"
              color="error"
              onClick={handleOpenAlertDialog}
            >
              Delete Topic
            </Button>
            <Dialog
              open={deleteTopicAlertDialogIsOpen}
              onClose={handleCloseAlertDialog}
              aria-labelledby="alert-dialog-title"
              aria-describedby="alert-dialog-description"
              role="alertdialog"
            >
              <DialogTitle id="alert-dialog-title">
                Delete topic {topic.name}?
              </DialogTitle>
              <DialogContent>
                <DialogContentText
                  id="alert-dialog-description"
                  sx={{ color: "red" }}
                >
                  All the posts and comments of this topic will be gone. <br />
                  Discuss with other moderators, if any, before making this
                  decision. <br />
                  To proceed, type{" "}
                  <span style={{ fontWeight: "bold", fontFamily: "monospace" }}>
                    {topic.name}
                  </span>{" "}
                  below:
                </DialogContentText>
                <TextField
                  sx={{ width: "100%", mt: 2 }}
                  id="outlined-basic"
                  label={`Type ${topic.name} for confirmation`}
                  variant="outlined"
                  required
                  value={topicNameForDeleteConfirmation}
                  onChange={(e) => {
                    setTopicNameForConfirmation(e.target.value);
                  }}
                />
              </DialogContent>
              <DialogActions>
                <Button onClick={handleCloseAlertDialog} autoFocus>
                  Cancel
                </Button>
                <Button
                  onClick={handleDeleteTopic}
                  disabled={topicNameForDeleteConfirmation != topic.name}
                  sx={{ color: "red" }}
                >
                  Delete
                </Button>
              </DialogActions>
            </Dialog>
          </AccordionDetails>
        </Accordion>
      )}
    </Box>
  );
}
