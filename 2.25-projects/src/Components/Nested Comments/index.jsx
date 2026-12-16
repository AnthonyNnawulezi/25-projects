import { useState } from "react";
import Comment from "./comment";

function NestedComments() {
  const [commentValues, setCommentValues] = useState([]);
  const [comment, setComment] = useState("");

  function addComment() {
    commentValues.push();
  }

  return (
    <main className="nested-comments-container">
      <textarea
        cols={60}
        rows={10}
        onChange={(e) => setComment(e.target.value)}
      ></textarea>
      <button className="add-comment-button" type="button" onClick={addComment}>
        Add Comment
      </button>
      <div className="comment-reply-box">
        {comment && (
          <Comment
            className={'hide, comment ? "show" : ""'}
            addComment={addComment}
            comment={comment}
          />
        )}
      </div>
    </main>
  );
}

export default NestedComments;
