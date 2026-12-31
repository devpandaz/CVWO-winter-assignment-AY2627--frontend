import type { Comment, Post, Topic } from "~/lib/types";
import { useAppSelector } from "~/hooks";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import ThumbDownOffAltIcon from "@mui/icons-material/ThumbDownOffAlt";
import CardActionArea from "@mui/material/CardActionArea";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import IconButton from "@mui/material/IconButton";
import { Box, Button, Card, Stack, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import React, { useEffect, useRef } from "react";
import Paper from "@mui/material/Paper";
import {
  Link,
  NavLink,
  useFetcher,
  useLocation,
  useNavigate,
} from "react-router";
import { checkUserCanModerate } from "../routes/protected_routes/topics/topic/moderators/utils";
// Adds support for English language.
import "react-time-ago/locale/en";
import { RichTextReadOnly, type RichTextEditorRef } from "mui-tiptap";
import useExtensions from "~/components/wysiwyg/useExtensions";
import ReactTimeAgo from "react-time-ago";
import WysiwygEditor from "~/components/wysiwyg/editor";
import type { SnackbarCloseReason } from "@mui/material/Snackbar";
import Snackbar from "@mui/material/Snackbar";

export function PostCardContent({
  post,
  topic,
  detailed: individualPostView = true,
  inView,
}: {
  post: Post;
  topic: Topic;
  detailed?: boolean;
  inView: "topic" | "profile";
}) {
  const currentUser = useAppSelector((state) => state.user);
  const extensions = useExtensions();
  const userCanModerate = checkUserCanModerate(topic.moderationsByCurrentUser);
  const basePath = `/topics/${topic.name}/posts/${post.ID}`;

  let fetcher = useFetcher();
  const bull = (
    <Box
      component="span"
      sx={{ display: "inline-block", mx: "2px", transform: "scale(0.8)" }}
    >
      •
    </Box>
  );

  const postIsDeleted = post.userID === null;

  const postMetadata = (
    <>
      <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
        {postIsDeleted ? (
          // post was deleted
          "[deleted]"
        ) : inView == "topic" ? (
          // in topic view, we show user name who posted
          <Link
            to={`/user/${post.user.name}/posts`}
            onClick={(e) => e.stopPropagation()}
          >
            {post.user.name}
          </Link>
        ) : (
          // in profile view, we show topic name where the post belongs
          <Link
            to={`/topics/${topic.name}/posts`}
            onClick={(e) => e.stopPropagation()}
          >
            {topic.name}
          </Link>
        )}
        {bull}
        <ReactTimeAgo date={post.CreatedAt} locale="en" />
      </Typography>
      <Typography variant="h5" component="div">
        {postIsDeleted ? "[deleted]" : post.title}
      </Typography>
    </>
  );

  const [copiedPostURLSnackbarOpen, setCopiedPostURLSnackbarOpen] =
    React.useState(false);

  const handleCloseCopiedPostURLSnackbar = (
    event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setCopiedPostURLSnackbarOpen(false);
  };

  const location = useLocation();

  return (
    <>
      <CardContent>
        <Stack spacing={1}>
          {postMetadata}
          {individualPostView && !postIsDeleted && post.body != "<p></p>" && (
            // only show post body if not [deleted] and not empty (<p></p>)
            <Paper sx={{ p: 2 }}>
              <RichTextReadOnly content={post.body} extensions={extensions} />
            </Paper>
          )}
        </Stack>
      </CardContent>
      <CardActions>
        <IconButton
          aria-label="upvote"
          disabled={postIsDeleted}
          onClick={(e) => {
            e.stopPropagation();
            fetcher.submit(
              {},
              {
                action: `${basePath}/${post.upvotedByCurrentUser === null || post.upvotedByCurrentUser === false ? "upvote" : "remove-upvote"}`,
                method: "post",
              },
            );
          }}
        >
          {post.upvotedByCurrentUser === null ||
          post.upvotedByCurrentUser === false ? (
            <ThumbUpOffAltIcon />
          ) : (
            <ThumbUpIcon />
          )}
        </IconButton>
        <Typography variant="body1">{post.upvotes}</Typography>
        <IconButton
          aria-label="downvote"
          disabled={postIsDeleted}
          onClick={(e) => {
            e.stopPropagation();
            fetcher.submit(
              {},
              {
                action: `${basePath}/${post.upvotedByCurrentUser === null || post.upvotedByCurrentUser === true ? "downvote" : "remove-downvote"}`,
                method: "post",
              },
            );
          }}
        >
          {post.upvotedByCurrentUser === null ||
          post.upvotedByCurrentUser === true ? (
            <ThumbDownOffAltIcon />
          ) : (
            <ThumbDownIcon />
          )}
        </IconButton>

        {!postIsDeleted && post.user.name == currentUser?.username && (
          // only owner of post can edit post, NOT EVEN moderator
          <Button
            component={NavLink}
            to={`${basePath}/edit`}
            size="small"
            onClick={(e) => e.stopPropagation()}
          >
            Edit
          </Button>
        )}

        {!postIsDeleted &&
          (post.user.name == currentUser?.username ||
            userCanModerate("Posts & Comments")) && (
            // owner of post can delete post, AND also moderator with "Posts & Comments" permission
            <Button
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                fetcher.submit(
                  { fromPath: location.pathname },
                  {
                    action: `${basePath}/delete`,
                    method: "post",
                  },
                );
              }}
            >
              Delete
            </Button>
          )}

        <Button
          size="small"
          onClick={async (e) => {
            e.stopPropagation();
            await navigator.clipboard.writeText(
              `${window.location.origin}/topics/${topic.name}/posts/${post.ID}`,
            );
            setCopiedPostURLSnackbarOpen(true);
          }}
        >
          Share
        </Button>
        <Snackbar
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          open={copiedPostURLSnackbarOpen}
          autoHideDuration={5000}
          onClose={handleCloseCopiedPostURLSnackbar}
          message="Copied Post URL to clipboard."
        />
      </CardActions>
    </>
  );
}

const NESTED_COMMENT_MARGIN_LEFT_UNIT_WIDTH = 3;

export function CommentCard({
  topic,
  post,
  comment,
  inView,
  focusCommentRef,
  focusCommentID,
}: {
  topic: Topic;
  post: Post;
  comment: Comment;
  inView: "post" | "profile";
  focusCommentRef?: React.RefObject<null | {
    divRef: React.RefObject<HTMLDivElement | null>;
    triggerReply: () => void;
    triggerEdit: () => void;
  }>;
  focusCommentID?: number | null;
}) {
  const currentUser = useAppSelector((state) => state.user);
  const extensions = useExtensions();
  const userCanModerate = checkUserCanModerate(topic.moderationsByCurrentUser);
  const basePath = `/topics/${topic.name}/posts/${post.ID}/comments/${comment.ID}`;

  let fetcher = useFetcher();

  const bull = (
    <Box
      component="span"
      sx={{ display: "inline-block", mx: "2px", transform: "scale(0.8)" }}
    >
      •
    </Box>
  );

  const commentIsDeleted = comment.userID === null;

  const commentMetadata = (
    <>
      <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
        {commentIsDeleted ? (
          // comment was deleted
          "[deleted]"
        ) : (
          <>
            {inView == "post" ? (
              // in post view, we show user name who commented
              <>
                <Link
                  to={`/user/${comment.user.name}/posts`}
                  onClick={(e) => e.stopPropagation()}
                >
                  {comment.user.name}
                </Link>
                {comment.user.ID == post.userID && (
                  <span
                    style={{ marginLeft: 5, fontWeight: "bold", color: "blue" }}
                  >
                    OP
                  </span>
                )}
              </>
            ) : (
              // in profile view, we show topic name and post title where the comment belongs
              <>
                <Link
                  to={`/topics/${topic.name}/posts`}
                  onClick={(e) => e.stopPropagation()}
                >
                  {topic.name}
                </Link>
                {bull}
                <Link
                  to={`/topics/${topic.name}/posts/${post.ID}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  {post.userID === null
                    ? // post is deleted, but we still show this comment listed under the user profile
                      "[deleted]"
                    : post.title}
                </Link>
              </>
            )}
          </>
        )}
        {bull}
        <ReactTimeAgo date={comment.CreatedAt} locale="en" />
      </Typography>
    </>
  );

  const [replying, setReplying] = React.useState(false);
  const [editing, setEditing] = React.useState(false);

  const marginLeft =
    comment.path == "" || inView == "profile" // in user profile view, the comments are not listed hierarchically, ie they dont have "replies"
      ? 0
      : NESTED_COMMENT_MARGIN_LEFT_UNIT_WIDTH * comment.path.split(".").length;

  const rteRef = React.useRef<RichTextEditorRef>(null);

  function onSaveEdits() {
    const commentBodyHTML = rteRef.current?.editor?.getHTML()!;
    if (commentBodyHTML == "<p></p>" || commentBodyHTML == "") {
      // comment body is empty, do nothing
      return;
    }
    fetcher.submit(
      {
        newCommentBody: commentBodyHTML,
      },
      {
        action: `/topics/${post.topicName}/posts/${post.ID}/comments/${comment.ID}/edit`,
        method: "post",
      },
    );
  }

  React.useEffect(() => {
    if (fetcher.data?.success) {
      // no error, edit comment successful
      setEditing(false);
    }
  }, [fetcher.data]);

  const [copiedCommentURLSnackbarOpen, setCopiedCommentURLSnackbarOpen] =
    React.useState(false);

  const handleCloseCopiedCommentURLSnackbar = (
    event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setCopiedCommentURLSnackbarOpen(false);
  };

  function triggerReply() {
    setReplying(true);
  }
  function triggerEdit() {
    setEditing(true);
  }

  useEffect(() => {
    if (editing) {
      ref.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
      rteRef.current?.editor?.commands.focus("end");
    }
  }, [editing]);

  const ref = useRef<HTMLDivElement>(null);

  if (comment.ID == focusCommentID) {
    if (focusCommentRef !== undefined) {
      focusCommentRef.current = { divRef: ref, triggerReply, triggerEdit };
    }
  }

  const navigate = useNavigate();

  const cardContent = (
    <>
      <CardContent>
        {commentMetadata}
        {editing ? (
          <Stack spacing={1} sx={{ mt: 1 }}>
            <WysiwygEditor
              rteRef={rteRef}
              placeholder=""
              initialContent={comment.body}
            />
            <Stack direction="row" spacing={2}>
              <Button
                onClick={() => {
                  setEditing(false);
                }}
                style={{ marginLeft: "auto" }}
              >
                Cancel
              </Button>
              <Button variant="contained" onClick={onSaveEdits}>
                Save Edits
              </Button>
            </Stack>
            {fetcher.data?.error && (
              <Typography variant="subtitle1" sx={{ color: "red" }}>
                {fetcher.data?.error}
              </Typography>
            )}
          </Stack>
        ) : (
          <RichTextReadOnly
            content={commentIsDeleted ? "<p>[deleted]</p>" : comment.body}
            extensions={extensions}
          />
        )}
      </CardContent>
      <CardActions>
        <IconButton
          aria-label="upvote"
          disabled={commentIsDeleted}
          onClick={(e) => {
            e.stopPropagation();
            fetcher.submit(
              {},
              {
                action: `${basePath}/${comment.upvotedByCurrentUser === null || comment.upvotedByCurrentUser === false ? "upvote" : "remove-upvote"}`,
                method: "post",
              },
            );
          }}
        >
          {comment.upvotedByCurrentUser === null ||
          comment.upvotedByCurrentUser === false ? (
            <ThumbUpOffAltIcon />
          ) : (
            <ThumbUpIcon />
          )}
        </IconButton>
        <Typography variant="body1">{comment.upvotes}</Typography>
        <IconButton
          aria-label="downvote"
          disabled={commentIsDeleted}
          onClick={(e) => {
            e.stopPropagation();
            fetcher.submit(
              {},
              {
                action: `${basePath}/${comment.upvotedByCurrentUser === null || comment.upvotedByCurrentUser === true ? "downvote" : "remove-downvote"}`,
                method: "post",
              },
            );
          }}
        >
          {comment.upvotedByCurrentUser === null ||
          comment.upvotedByCurrentUser === true ? (
            <ThumbDownOffAltIcon />
          ) : (
            <ThumbDownIcon />
          )}
        </IconButton>

        {!commentIsDeleted &&
          comment.user.name == currentUser?.username &&
          // only owner of comment can edit comment, NOT EVEN moderator
          (inView == "post" ? (
            // in post view, trigger edit like normal
            <Button size="small" onClick={triggerEdit} disabled={editing}>
              Edit
            </Button>
          ) : (
            // in profile view, take user back to post view to edit this comment there
            <Button
              component={Link}
              to={`${window.location.origin}/topics/${topic.name}/posts/${post.ID}?editCommentID=${comment.ID}`}
              size="small"
              onClick={(e) => e.stopPropagation()}
            >
              Edit
            </Button>
          ))}

        {!commentIsDeleted &&
          (comment.user.name == currentUser?.username ||
            userCanModerate("Posts & Comments")) && (
            // owner of comment can delete comment, AND also moderator with "Posts & Comments" permission
            <Button
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                fetcher.submit(
                  {},
                  {
                    action: `${basePath}/delete`,
                    method: "post",
                  },
                );
              }}
            >
              Delete
            </Button>
          )}

        {inView == "post" ? (
          <Button
            size="small"
            disabled={commentIsDeleted}
            onClick={triggerReply}
          >
            Reply
          </Button>
        ) : (
          // in profile view, take user back to post view to reply to this comment there
          <Button
            component={Link}
            to={`${window.location.origin}/topics/${topic.name}/posts/${post.ID}?replyCommentID=${comment.ID}`}
            size="small"
            onClick={(e) => e.stopPropagation()}
          >
            Reply
          </Button>
        )}

        <Button
          size="small"
          onClick={async (e) => {
            e.stopPropagation();
            await navigator.clipboard.writeText(
              `${window.location.origin}/topics/${topic.name}/posts/${post.ID}?viewCommentID=${comment.ID}`,
            );
            setCopiedCommentURLSnackbarOpen(true);
          }}
        >
          Share
        </Button>
        <Snackbar
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          open={copiedCommentURLSnackbarOpen}
          autoHideDuration={5000}
          onClose={handleCloseCopiedCommentURLSnackbar}
          message="Copied Comment URL to clipboard."
        />
      </CardActions>
    </>
  );

  return (
    <div ref={ref}>
      <Card
        variant="outlined"
        sx={{
          marginLeft,
        }}
      >
        {inView == "profile" ? (
          // in profile view, clicking on this comment card take user to where the comment is in the post view
          <CardActionArea
            // component={Link}
            // to={`/topics/${topic.name}/posts/${post.ID}?viewCommentID=${comment.ID}`}
            onClick={() => {
              navigate(
                `/topics/${topic.name}/posts/${post.ID}?viewCommentID=${comment.ID}`,
              );
            }}
          >
            {cardContent}
          </CardActionArea>
        ) : (
          // in post view, simply render card content
          cardContent
        )}
      </Card>
      {replying && (
        <NewComment
          setReplying={setReplying}
          post={post}
          parentComment={comment}
        />
      )}
      {inView == "post" &&
        // only in post view are the comments listed hierarchically, ie they have "replies"
        comment.replies.map((r) => (
          // recursively displays replies
          <CommentCard
            key={r.ID}
            topic={topic}
            post={post}
            comment={r}
            inView="post"
            focusCommentRef={focusCommentRef}
            focusCommentID={focusCommentID}
          />
        ))}
    </div>
  );
}

export function NewComment({
  setReplying,
  post,
  parentComment,
}: {
  setReplying: React.Dispatch<React.SetStateAction<boolean>>;
  post: Post;
  parentComment?: Comment;
}) {
  const replyingToThePostItself = parentComment === undefined;
  const rteRef = React.useRef<RichTextEditorRef>(null);

  let fetcher = useFetcher();

  function onComment() {
    const commentBodyHTML = rteRef.current?.editor?.getHTML()!;
    if (commentBodyHTML == "<p></p>" || commentBodyHTML == "") {
      // comment body is empty, do nothing
      return;
    }
    fetcher.submit(
      {
        commentBody: commentBodyHTML,
        commentPath: path,
      },
      {
        action: `/topics/${post.topicName}/posts/${post.ID}/comments/new`,
        method: "post",
      },
    );
  }
  const path = replyingToThePostItself
    ? ""
    : parentComment.path == ""
      ? `${parentComment.ID}`
      : `${parentComment.path}.${parentComment.ID}`;
  const marginLeft =
    path == ""
      ? 0
      : NESTED_COMMENT_MARGIN_LEFT_UNIT_WIDTH * path.split(".").length;

  React.useEffect(() => {
    if (fetcher.data?.success) {
      // no error, add comment successful, close this component
      setReplying(false);
    }
  }, [fetcher.data]);

  useEffect(() => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
    rteRef.current?.editor?.commands.focus();
  }, []);

  const ref = useRef<HTMLElement>(null);

  return (
    <Box ref={ref} sx={{ marginLeft, mb: 2 }}>
      <WysiwygEditor
        rteRef={rteRef}
        placeholder={
          replyingToThePostItself
            ? "Join the conversation"
            : `Reply to ${parentComment.user.name}`
        }
      />
      <Stack direction="row" spacing={2}>
        <Button
          onClick={() => {
            setReplying(false);
          }}
          style={{ marginLeft: "auto" }}
        >
          Cancel
        </Button>
        <Button variant="contained" onClick={onComment}>
          Comment
        </Button>
      </Stack>
      {fetcher.data?.error && (
        <Typography variant="subtitle1" sx={{ color: "red" }}>
          {fetcher.data?.error}
        </Typography>
      )}
    </Box>
  );
}
