import { connection } from "../connection";
import {
  deletePostTemplate,
  getPostTemplate,
  insertPostTemplate,
  selectPostsTemplate,
} from "./query-templates";
import { IPost } from "./types";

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
  userId,
}: {
  title: string;
  body: string;
  userId: string;
}): Promise<IPost> =>
  new Promise((resolve, reject) => {
    const createdAt = new Date().toISOString();

    connection.run(
      insertPostTemplate,
      [title, body, userId, createdAt],
      function (insertError) {
        if (insertError) {
          reject(insertError);
          return;
        }

        connection.get(
          "SELECT * FROM posts WHERE id = ?",
          [this.lastID],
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
