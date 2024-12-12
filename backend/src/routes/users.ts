import { Request, Response, Router } from "express";
import { getUserById, getUsers, getUsersCount } from "../db/users/users";
import { User } from "../db/users/types";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  const pageNumber = Number(req.query.page) || 0;
  const pageSize = Number(req.query.limit) || 4;
  if (pageNumber < 0 || pageSize < 1) {
    res.status(400).send({ message: "Invalid page number or page size" });
    return;
  }

  const users = await getUsers(pageNumber, pageSize);
  res.send(users);
});

router.get("/count", async (req: Request, res: Response) => {
  const count = await getUsersCount();
  res.send({ count });
});

router.get("/:userId", async (req: Request, res: Response) => {
  const userId = req.params.userId;

  if (!userId) {
    res.status(400).send({ error: "userId is required" });
    return;
  }

  try {
    const user = await getUserById(userId);
    if (!user) {
      res.status(400).send({ error: "User not found" });
      return;
    }
    res.send(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).send({ message: "Internal server error" });
  }
});

export default router;
