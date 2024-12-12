import { Request, Response, Router } from "express";
import { getUserById, getUsers, getUsersCount } from "../db/users/users";
import { handleHttpError } from "../utils/helpers";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const pageNumber = Number(req.query.page) || 0;
    const pageSize = Number(req.query.limit) || 4;

    if (pageNumber < 0) {
      res.status(400).json({
        message: "Page number must be a non-negative integer",
      });
      return;
    }

    if (pageSize < 1 || pageSize > 100) {
      res.status(400).json({
        message: "Page size must be between 1 and 100",
      });
      return;
    }

    const [users, totalUsers] = await Promise.all([
      getUsers(pageNumber, pageSize),
      getUsersCount(),
    ]);

    if (users.length === 0) {
      res.status(404).json({
        message: "No users found",
      });
      return;
    }

    res.status(200).json({
      message: "Users retrieved successfully",
      data: users,
      meta: {
        pageNumber,
        pageSize,
        total: totalUsers,
      },
    });
  } catch (error) {
    return handleHttpError(error, res, {
      logError: true,
      defaultMessage: "Failed to retrieve users",
      defaultErrorCode: "USER_CREATION_ERROR",
    });
  }
});

router.get("/count", async (req: Request, res: Response) => {
  try {
    const count = (await getUsersCount()) as unknown as number;

    if (count < 0) {
      res.status(500).json({
        message: "Invalid user count retrieved",
        error: "INVALID_COUNT",
      });
      return;
    }

    res.status(200).json({
      count,
      message: "Total users retrieved successfully",
    });
  } catch (error) {
    return handleHttpError(error, res, {
      logError: true,
      defaultMessage: "Failed to retrieve user count",
      defaultErrorCode: "COUNT_RETRIEVAL_ERROR",
    });
  }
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
    return handleHttpError(error, res, {
      logError: true,
      defaultMessage: "Failed to retrieve user",
      defaultErrorCode: "USER_RETREIVAL_ERROR",
    });
  }
});

export default router;
