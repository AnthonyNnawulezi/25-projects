import { useState } from "react";
import CommentItem from "./CommentItem";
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
//           <Comment singleComment={singleComment} key={singleComment} />
//         ))}
//       </div>
//     </main>
//   );
// }



// Creates a unique ID for top-level comments


function createCommentId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function NestedComments() {
  const [comments, setComments] = useState([]);
  const [newCommentText, setNewCommentText] = useState("");

  // Adds a top-level comment if the text is not just whitespace
  function handleAddComment(event) {
    event.preventDefault();
    const trimmedText = newCommentText.trim();
    if (!trimmedText) return;

    const newComment = {
      id: createCommentId(),
      text: trimmedText,
    };

    setComments((prevComments) => [...prevComments, newComment]);
    setNewCommentText("");
  }

  return (
    <main className="nested-comments-container">
      <h1>Comments</h1>

      <form className="comment-composer" onSubmit={handleAddComment}>
        <textarea
          className="comment-textarea"
          rows={2}
          placeholder="Add a comment..."
          value={newCommentText}
          onChange={(e) => setNewCommentText(e.target.value)}
        />
        <button type="submit" className="primary-button">
          Add Comment
        </button>
      </form>

      <section className="comments-list" aria-label="Comments">
        {comments.length === 0 ? (
          <p>No comments yet. Start the conversation!</p>
        ) : (
          comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))
        )}
      </section>
    </main>
  );
}

export default NestedComments;

export default NestedComments;
