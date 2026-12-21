import { useState } from "react";
import Comment from "./Comment";
import CommentForm from "./CommentForm";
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
  // All the top-level comments. Each one is an object: { id, text }
  const [comments, setComments] = useState([]);

  function addComment(commentText) {
    // Give every comment its own unique id so React can tell them apart
    const newComment = { id: crypto.randomUUID(), text: commentText };

    // Copy the old comments and add the new one at the end
    setComments((previousComments) => [...previousComments, newComment]);
  }

  return (
    <main className="nested-comments-container">
      <CommentForm
        label="Write a comment"
        submitLabel="Add Comment"
        onSubmit={addComment}
      />

      <div className="comment-list">
        {comments.map((comment) => (
          // key uses the unique id, NOT the text, so identical comments are fine
          <Comment key={comment.id} text={comment.text} />
        ))}
      </div>
    </main>
  );
}

export default NestedComments;
