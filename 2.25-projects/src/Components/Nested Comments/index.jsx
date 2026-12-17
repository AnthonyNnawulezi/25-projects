import { useState } from "react";
import Comment from "./comment";

function NestedComments() {
  const [commentValues, setCommentValues] = useState([]);
  const [comment, setComment] = useState("");

  function addComment() {
    setCommentValues((previous) => [...previous, comment]);
  }

  return (
    <main className="nested-comments-container">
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
          <Comment
            className={'hide, comment ? "show" : ""'}
            singleComment={singleComment}
            key={singleComment}
            setComment={setComment}
          />
        ))}
      </div>
    </main>
  );
}

export default NestedComments;
