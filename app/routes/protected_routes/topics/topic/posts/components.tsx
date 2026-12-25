import type { Comment, Permission, Post, Topic } from "~/lib/types";
import { useAppSelector, useAppDispatch } from "~/hooks";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import ThumbDownOffAltIcon from "@mui/icons-material/ThumbDownOffAlt";
import CardActionArea from "@mui/material/CardActionArea";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import IconButton from "@mui/material/IconButton";
import { fetchResource } from "~/lib/utils";
import type { Route } from "../+types/view";
import { Box, Button, ButtonGroup, Card, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { ViewTransition } from "react";
import { Form, Link, NavLink, Outlet, useFetcher } from "react-router";
import axios from "axios";
import { API_BASE_URL } from "~/lib/constants";
import { useUserCanModerate } from "../moderators/hooks";
import { topicContext } from "../context";
// Adds support for English language.
import "react-time-ago/locale/en";
import { RichTextReadOnly } from "mui-tiptap";
import useExtensions from "~/components/wysiwyg/useExtensions";
import ReactTimeAgo from "react-time-ago";
import { ThumbDown, ThumbUp } from "@mui/icons-material";

export function PostCard({
  post,
  topic,
  detailed = true,
}: {
  post: Post;
  topic: Topic;
  detailed?: boolean;
}) {
  const currentUser = useAppSelector((state) => state.user);
  const extensions = useExtensions();
  const userCanModerate = useUserCanModerate(topic.moderationsByCurrentUser);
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

  const postMetadata = (
    <>
      {" "}
      <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
        <Link to={`/users/${post.user.name}`}>{post.user.name}</Link>
        {bull}
        <ReactTimeAgo date={post.CreatedAt} locale="en" />
      </Typography>
      <Typography variant="h5" component="div">
        {post.title}
      </Typography>
    </>
  );

  return (
    <Card variant="outlined">
      <CardContent>
        {detailed ? (
          <>
            {postMetadata}
            <RichTextReadOnly
              content={post.body}
              extensions={extensions}
              sx={{ border: "1px solid black" }}
            />
          </>
        ) : (
          <CardActionArea
            component={Link}
            to={`/topics/${topic.name}/posts/${post.ID}`}
          >
            {postMetadata}
          </CardActionArea>
        )}
      </CardContent>
      <CardActions>
        <IconButton
          aria-label="upvote"
          onClick={() => {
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
        {post.upvotes}
        <IconButton
          aria-label="downvote"
          onClick={() => {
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

        {post.user.name == currentUser?.username && (
          // only owner of post can edit post, NOT EVEN moderator
          <Button component={NavLink} to={`${basePath}/edit`} size="small">
            Edit
          </Button>
        )}
        {(post.user.name == currentUser?.username ||
          userCanModerate("Posts & Comments")) && (
          // owner of post can delete post, AND also moderator with "Posts & Comments" permission
          <Button
            size="small"
            onClick={() => {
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
      </CardActions>
    </Card>
  );
}

export function CommentCard({
  topic,
  post,
  comment,
}: {
  topic: Topic;
  post: Post;
  comment: Comment;
}) {
  const currentUser = useAppSelector((state) => state.user);
  const extensions = useExtensions();
  const userCanModerate = useUserCanModerate(topic.moderationsByCurrentUser);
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

  const commentMetadata = (
    <>
      <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
        <Link to={`/users/${comment.user.name}`}>{comment.user.name}</Link>
        {bull}
        <ReactTimeAgo date={comment.CreatedAt} locale="en" />
      </Typography>
    </>
  );

  return (
    <>
      <Card
        variant="outlined"
        sx={{
          paddingLeft:
            comment.path == "" ? 0 : (5 * comment.path.split(".").length),
        }}
      >
        <CardContent>
          {commentMetadata}
          <RichTextReadOnly content={comment.body} extensions={extensions} />
        </CardContent>
        <CardActions>
          <IconButton
            aria-label="upvote"
            onClick={() => {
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
          {comment.upvotes}
          <IconButton
            aria-label="downvote"
            onClick={() => {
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

          {comment.user.name == currentUser?.username && (
            // only owner of comment can edit comment, NOT EVEN moderator
            <Button component={NavLink} to={`${basePath}/edit`} size="small">
              Edit
            </Button>
          )}
          {(comment.user.name == currentUser?.username ||
            userCanModerate("Posts & Comments")) && (
            // owner of comment can delete comment, AND also moderator with "Posts & Comments" permission
            <Button
              size="small"
              onClick={() => {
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
        </CardActions>
      </Card>
      {comment.replies.map((r) => (
        // recursively displays replies
        <CommentCard topic={topic} post={post} comment={r} />
      ))}
    </>
  );
}
