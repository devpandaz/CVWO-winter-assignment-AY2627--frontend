import type { Route } from "./+types/posts";
import { fetchResource } from "~/lib/utils";
import { Box, Card, Typography } from "@mui/material";
import type { Post } from "~/lib/types";
import { PostCardContent } from "~/components/post-and-comments";
import CardActionArea from "@mui/material/CardActionArea";
import { useNavigate } from "react-router";
import { useAppSelector } from "~/hooks";
import { userContext } from "../topics/topic/context";

export async function clientLoader({ params, context }: Route.ClientLoaderArgs) {
  const posts = await fetchResource<Post[]>(
    "get",
    `/user/${params.username}/posts`,
  );
  return {posts: posts as Post[], requestedUser: context.get(userContext)}
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export function meta({loaderData}: Route.MetaArgs) {
  if (!loaderData) return

  const {requestedUser} = loaderData

  return [
    { title: `Posts - ${requestedUser.name}` },
    {
      name: "description",
      content: `Posts - ${requestedUser.name}`,
    },
  ];
}

export default function Posts({
  loaderData,
  params,
}: Route.ComponentProps) {

  const {posts, requestedUser} = loaderData

  const navigate = useNavigate();

  const currentUser = useAppSelector((state) => state.user);

  return (
    <>
      {posts.length == 0 && (
        <Typography variant="body1" sx={{ mt: 2 }}>
          {currentUser?.username == requestedUser.name ? "You" : requestedUser.name} haven't made any posts yet.{" "}
        </Typography>
      )}
      {posts.map((post) => (
        <Card key={post.ID} variant="outlined">
          <CardActionArea
            // component={Link}
            // to={`/topics/${topic.name}/posts/${post.ID}`}
            onClick={() => {
              navigate(`/topics/${post.topicName}/posts/${post.ID}`);
            }}
          >
            <PostCardContent
              post={post}
              topic={post.topic}
              detailed={false}
              inView="profile"
            />
          </CardActionArea>
        </Card>
      ))}
    </>
  );
}
