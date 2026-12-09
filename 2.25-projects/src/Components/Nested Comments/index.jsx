import { useState } from "react";

function NestedComments() {
  const [addComment, setAddComment] = useState("");
  const [comment, setComment] = useState("");

  return (
    <main className="nested-comments-container">
      <textarea cols={30} rows={20}></textarea>
      <button className="add-button">Add Comment</button>
      <div className="comment-reply-box"></div>
    </main>
  );
}

export default NestedComments;
