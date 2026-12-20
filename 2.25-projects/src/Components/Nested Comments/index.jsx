import { useState } from "react";
import Comment from "./Comment";
import { createComment, addReplyToTree } from "./comments";
import "./comments.css";

// function NestedComments() {
//   const [commentValues, setCommentValues] = useState([]);
//   const [comment, setComment] = useState("");

//   function addComment() {
//     setCommentValues((previous) => [...previous, comment]);
//   }

//   return (
//     <main className="nested-comments-container">
//       <textarea
//         cols={20}
//         rows={2}
//         onChange={(e) => setComment(e.target.value)}
//       ></textarea>
//       <button className="add-comment-button" type="button" onClick={addComment}>
//         Add Comment
//       </button>
//       <div className="comment-reply-box">
//         {commentValues.map((singleComment) => (
//           <CommentItem singleComment={singleComment} key={singleComment} />
//         ))}
//       </div>
//     </main>
//   );
// }

// Creates a unique ID for top-level comments

function NestedComments() {
  // The ENTIRE comment tree lives here. Each comment is
  // { id, text, replies: [...] }.
  const [comments, setComments] = useState([]);

  // Controlled draft for the top-level textarea.
  const [draft, setDraft] = useState("");

  function handleAddComment() {
    const trimmed = draft.trim();

    // Ignore empty or whitespace-only input.
    if (!trimmed) return;

    setComments((previousComments) => [
      ...previousComments,
      createComment(trimmed),
    ]);

    // Clear the textarea (works because it's controlled).
    setDraft("");
  }

  // Called by any Comment, at any depth, when the user submits a reply.
  function handleAddReply(parentId, replyText) {
    const trimmed = replyText.trim();
    if (!trimmed) return;

    setComments((previousComments) =>
      addReplyToTree(previousComments, parentId, trimmed),
    );
  }

  return (
    <main className="nested-comments-container">
      <label htmlFor="new-comment" className="sr-only">
        New comment
      </label>
      <textarea
        id="new-comment"
        cols={20}
        rows={2}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />

      <button
        className="add-comment-button"
        type="button"
        onClick={handleAddComment}
      >
        Add Comment
      </button>

      <div className="comment-reply-box">
        {comments.map((comment) => (
          <Comment
            key={comment.id}
            comment={comment}
            onReply={handleAddReply}
          />
        ))}
      </div>
    </main>
  );
}

export default NestedComments;
