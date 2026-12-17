import { useState } from "react";

function Comment({ singleComment, setComment }) {
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [replies, setReplies] = useState([]);

  function addReply() {
    setIsReplying(true);
    setReplies((previous) => [...previous, replies]);
  }

  function submit() {
    setReplies((prev) => [...prev, replyText]);
    setReplyText("");
  }

  function cancel() {
    setComment("");
    setIsReplying(false);
  }
  return (
    <section>
      <p>{singleComment}</p>
      <button type="button" onClick={addReply} className="add-comment-button">
        Add Reply
      </button>
      {isReplying && (
        <form className="comment-button">
          <textarea
            onChange={(e) => setReplyText(e.target.value)}
            cols="20"
            rows="2"
          ></textarea>
          <button type="button" onClick={submit}>
            Submit
          </button>
          <button type="button" onClick={cancel}>
            Cancel
          </button>
        </form>
      )}
      {replies.map((reply, index) => (
        <p key={index}>{reply}</p>
      ))}
    </section>
  );
}

export default Comment;
