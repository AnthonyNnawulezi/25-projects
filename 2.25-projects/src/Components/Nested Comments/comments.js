// A tiny ID generator. Every comment and reply gets a unique number, so we
// always have a stable `key` and can find a comment by id later.
let nextCommentId = 1;

/**
 * Creates a comment object.
 * @param {string} text - The comment body (already trimmed).
 * @returns {{ id: number, text: string, replies: Array }}
 */
export function createComment(text) {
  return { id: nextCommentId++, text, replies: [] };
}

/**
 * Returns a NEW comments tree with a reply inserted under `parentId`.
 * Pure function: it never mutates the input — it returns a fresh tree so
 * React sees a new reference and re-renders.
 */
export function addReplyToTree(comments, parentId, replyText) {
  return comments.map((comment) => {
    // Found the target comment → append the new reply to its replies list.
    if (comment.id === parentId) {
      return {
        ...comment,
        replies: [...comment.replies, createComment(replyText)],
      };
    }

    // Otherwise, keep this comment but recursively search its replies.
    return {
      ...comment,
      replies: addReplyToTree(comment.replies, parentId, replyText),
    };
  });
}
