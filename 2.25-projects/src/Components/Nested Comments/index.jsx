import { useState } from "react";
import Comment from "./Comment";
import "./nested-comments.css";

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
  // Store all top-level comments.
  const [comments, setComments] = useState([]);

  // Store the text entered into the comment textarea.
  const [commentText, setCommentText] = useState("");

  // Add a new comment.
  function handleAddComment(event) {
    // Prevent the browser from reloading the page.
    event.preventDefault();

    // Remove unnecessary whitespace.
    const trimmedComment = commentText.trim();

    // Prevent empty comments from being submitted.
    if (!trimmedComment) return;

    // Create a comment with a unique ID.
    const newComment = {
      id: crypto.randomUUID(),
      text: trimmedComment,
    };

    // Add the new comment without modifying the previous array.
    setComments((previousComments) => [...previousComments, newComment]);

    // Clear the textarea after submission.
    setCommentText("");
  }

  return (
    <main className="nested-comments-container">
      <h1>Nested Comments</h1>

      {/* Form for creating a top-level comment. */}
      <form className="comment-form" onSubmit={handleAddComment}>
        <label htmlFor="new-comment">Write a comment</label>

        <textarea
          id="new-comment"
          rows={3}
          value={commentText}
          placeholder="Write your comment..."
          onChange={(event) => setCommentText(event.target.value)}
        />

        <button
          className="add-comment-button"
          type="submit"
          disabled={!commentText.trim()}
        >
          Add Comment
        </button>
      </form>

      {/* Display all top-level comments. */}
      <div className="comments-list">
        {comments.length === 0 && (
          <p className="empty-comments">
            No comments yet. Be the first to comment.
          </p>
        )}

        {comments.map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))}
      </div>
    </main>
  );
}

export default NestedComments;
