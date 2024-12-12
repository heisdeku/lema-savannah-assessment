import { connection } from "../connection";
import {
  deletePostTemplate,
  getPostTemplate,
  insertPostTemplate,
  selectPostsTemplate,
} from "./query-templates";
import { IPost } from "./types";
import uuid4, * as uuid from "uuid4";

interface DatabaseError extends Error {
  code?: string;
}

export const getPosts = (userId: string): Promise<IPost[]> =>
  new Promise((resolve, reject) => {
    connection.all(selectPostsTemplate, [userId], (error, results) => {
      if (error) {
        reject(error);
      }
      resolve(results as IPost[]);
    });
  });

export const createPost = ({
  title,
  body,
  user_id,
}: {
  title: string;
  body: string;
  user_id: string;
}): Promise<IPost> =>
  new Promise((resolve, reject) => {
    const id = uuid4();
    const createdAt = new Date().toISOString();

    connection.run(
      insertPostTemplate,
      [id, user_id, title, body, createdAt],
      function (insertError) {
        if (insertError) {
          reject(insertError);
          return;
        }

        connection.get(
          "SELECT * FROM posts WHERE id = ?",
          [id],
          (selectError, newPost) => {
            if (selectError) {
              reject(selectError);
              return;
            }
            resolve(newPost as IPost);
          }
        );
      }
    );
  });

export const deletePost = (postId: string, userId: string) =>
  new Promise((resolve, reject) => {
    connection.get(getPostTemplate, [postId, userId], (selectError, post) => {
      if (selectError) {
        reject(selectError);
        return;
      }

      if (!post) {
        resolve(null);
        return;
      }

      connection.run(deletePostTemplate, [postId, userId], (deleteError) => {
        if (deleteError) {
          reject(deleteError);
          return;
        }
        resolve(post);
      });
    });
  });

export const getPostById = async (id: string): Promise<IPost | null> => {
  return new Promise((resolve, reject) => {
    connection.get(
      "SELECT * FROM posts WHERE id = ?",
      [id],
      (error: DatabaseError | null, post: IPost | undefined) => {
        if (error) {
          console.error("Database query error:", {
            message: error.message,
            code: error.code,
            stack: error.stack,
          });
          reject(new Error("Failed to retrieve user. Please try again later."));
          return;
        }

        if (post) {
          resolve(post);
        } else {
          resolve(null);
        }
      }
    );
  });
};
