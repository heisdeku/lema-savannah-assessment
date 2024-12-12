import { Request, Response, Router } from "express";
import {
  createPost,
  deletePost,
  getPostById,
  getPosts,
} from "../db/posts/posts";
import { handleHttpError } from "../utils/helpers";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId?.toString();
    if (!userId) {
      res.status(400).send({ error: "userId is required" });
      return;
    }
    const posts = await getPosts(userId);
    res.send(posts);
  } catch (error) {
    return handleHttpError(error, res, {
      logError: true,
      defaultMessage: "Failed to retrieve posts",
      defaultErrorCode: "POSTS_RETRIEVAL_ERROR",
    });
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const post = await createPost({
      title: req.body.title,
      body: req.body.body,
      user_id: req.body.userId,
    });

    res.status(201).send({ ...post });
  } catch (error) {
    return handleHttpError(error, res, {
      logError: true,
      defaultMessage: "Failed to create post",
      defaultErrorCode: "POST_CREATION_FAILED",
    });
  }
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

export default router;
