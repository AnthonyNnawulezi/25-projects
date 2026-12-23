import { useState } from "react";
import Comment from "./Comment";
import "./comments.css";

function NestedComments() {
  const [commentValues, setCommentValues] = useState([]);
  const [comment, setComment] = useState("");

  function addComment() {
    setCommentValues((previous) => [...previous, comment]);
  }

  return (
    <main className="nested-comments-container">
      <h1>Nested Comments</h1>
      <textarea
        cols={20}
        rows={2}
        onChange={(e) => setComment(e.target.value)}
      ></textarea>
      <button className="add-comment-button" type="button" onClick={addComment}>
        Add Comment
      </button>
      <div className="comment-reply-box">
        {commentValues.map((singleComment) => (
          <Comment singleComment={singleComment} key={singleComment} />
        ))}
      </div>
    </main>
  );
}

export default NestedComments;
