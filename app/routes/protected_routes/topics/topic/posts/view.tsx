import type { Permission, Post, Topic } from "~/lib/types";
import { useAppSelector, useAppDispatch } from "../../../../../hooks";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import ThumbDownOffAltIcon from "@mui/icons-material/ThumbDownOffAlt";
import CardActionArea from "@mui/material/CardActionArea";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import IconButton from "@mui/material/IconButton";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/view";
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
import useExtensions from "./wysiwyg/useExtensions";
import ReactTimeAgo from "react-time-ago";
import { ThumbDown, ThumbUp } from "@mui/icons-material";

export async function clientLoader({
  params,
  context,
}: Route.ClientLoaderArgs) {
  const post = await fetchResource<Post>(
    "get",
    `/topics/${params.topicName}/posts/${params.postID}`,
  );
  return { post: post as Post, topic: context.get(topicContext) };
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

const bull = (
  <Box
    component="span"
    sx={{ display: "inline-block", mx: "2px", transform: "scale(0.8)" }}
  >
    •
  </Box>
);

export function PostCardContent({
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
          // owner of post can edit post, AND also moderator with "Posts & Comments" permission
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

export default function ViewPost({
  loaderData,
  params,
  actionData,
}: Route.ComponentProps) {
  const { post, topic } = loaderData;

  console.log(post);

  return <PostCardContent post={post} topic={topic} />;
}
