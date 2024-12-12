import { Request, Response, Router } from "express";
import {
  createPost,
  deletePost,
  getPostById,
  getPosts,
} from "../db/posts/posts";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  const userId = req.query.userId?.toString();
  if (!userId) {
    res.status(400).send({ error: "userId is required" });
    return;
  }
  const posts = await getPosts(userId);
  res.send(posts);
});

router.delete("/:postId", async (req: Request, res: Response) => {
  const postId = req.params.postId;
  const post = await getPostById(postId);

  if (!post) {
    res.status(400).send({ error: "Post can't be found" });
    return;
  }

  try {
    const deletedPost = await deletePost(postId, post?.user_id);

    res.status(200).send({
      message: "Post deleted successfully",
      post: deletedPost,
    });
  } catch (error) {
    console.error("Error deleting post:", error);
    res.status(500).send({ error: "Internal server error" });
  }
});

router.post("/", async (req: Request, res: Response) => {
  const { title, body, userId } = req.body;

  try {
    const newPost = await createPost({
      title,
      body,
      userId,
    });

    res.status(201).send({
      message: "Post created successfully",
      post: newPost,
    });
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).send({ error: "Internal server error" });
  }
});

export default router;
