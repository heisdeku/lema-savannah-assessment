import { connection } from "../connection";
import { GET_USERS_COUNT, GET_USERS_WITH_ADDRESS } from "./query-templates";
import { User } from "./types";

interface DatabaseError extends Error {
  code?: string;
}

export const getUsers = async (
  pageNumber: number,
  pageSize: number
): Promise<User[]> => {
  // Validate input parameters
  if (pageNumber < 0) {
    throw new Error("Page number must be non-negative");
  }

  if (pageSize <= 0 || pageSize > 100) {
    throw new Error("Page size must be between 1 and 100");
  }

  return new Promise((resolve, reject) => {
    const offset = pageNumber * pageSize;

    connection.all(
      GET_USERS_WITH_ADDRESS,
      [offset, pageSize],
      (error: DatabaseError | null, results: User[]) => {
        if (error) {
          console.error("Database query error:", {
            message: error.message,
            code: error.code,
            stack: error.stack,
          });

          reject(
            new Error("Failed to retrieve users. Please try again later.")
          );
          return;
        }

        if (!Array.isArray(results)) {
          reject(new Error("Invalid database response"));
          return;
        }

        resolve(
          results.map((user) => {
            const address = user.address
              ? JSON.parse(user.address as unknown as string)
              : null;

            return {
              ...user,
              address,
            };
          })
        );
      }
    );
  });
};

export const getUsersCount = async () =>
  new Promise((resolve, reject) => {
    connection.get<{ count: number }>(GET_USERS_COUNT, (error, results) => {
      if (error) {
        reject(error);
      }
      resolve(results.count);
    });
  });

export const getUserById = async (id: string): Promise<User | null> => {
  return new Promise((resolve, reject) => {
    connection.get(
      "SELECT * FROM users WHERE id = ?",
      [id],
      (error: DatabaseError | null, user: User | undefined) => {
        if (error) {
          console.error("Database query error:", {
            message: error.message,
            code: error.code,
            stack: error.stack,
          });
          reject(new Error("Failed to retrieve user. Please try again later."));
          return;
        }

        if (user) {
          resolve({
            ...user,
            address: user.address
              ? JSON.parse(user.address as unknown as string)
              : null,
          });
        } else {
          resolve(null);
        }
      }
    );
  });
};
