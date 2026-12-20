import { useState } from "react";

// function CommentItem({ singleComment }) {
//   const [isReplying, setIsReplying] = useState(false);
//   const [replyText, setReplyText] = useState("");
//   const [replies, setReplies] = useState([]);

//   function addReply() {
//     setIsReplying(true);
//     // setReplies((previous) => [...previous, replies]);
//   }

//   function submit() {
//     setReplies((prev) => [...prev, replyText]);
//     setReplyText("");
//     setIsReplying(false);
//   }

//   function cancel() {
//     setReplyText("");
//     setIsReplying(false);
//   }
//   return (
//     <section>
//       <p>{singleComment}</p>
//       <button type="button" onClick={addReply} className="add-comment-button">
//         Add Reply
//       </button>
//       {isReplying && (
//         <form className="comment-button">
//           <textarea
//             onChange={(e) => setReplyText(e.target.value)}
//             cols="20"
//             rows="2"
//           ></textarea>
//           <button type="button" onClick={submit}>
//             Submit
//           </button>
//           <button type="button" onClick={cancel}>
//             Cancel
//           </button>
//         </form>
//       )}
//       {replies.map((reply, index) => (
//         <div key={index}>
//           <p>{reply}</p>
//           <button
//             type="button"
//             onClick={addReply}
//             className="add-comment-button"
//           >
//             Add Reply
//           </button>
//         </div>
//       ))}
//     </section>
//   );
// }

// Generates a simple unique ID for new replies

function createCommentId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// function createCommentId() {
//   return crypto.randomUUID();
// }

// Renders a single comment and recursively renders its nested replies
function CommentItem({ comment }) {
  const [isReplying, setIsReplying] = useState(false);
  const [draftReply, setDraftReply] = useState("");
  const [replies, setReplies] = useState([]);

  // Opens the reply box for this specific comment
  function handleOpenReply() {
    setIsReplying(true);
  }

  // Saves a non-empty reply and resets the reply box
  function handleReplySubmit(event) {
    event.preventDefault();
    const trimmedReply = draftReply.trim();
    if (!trimmedReply) return;

    const newReply = {
      id: createCommentId(),
      text: trimmedReply,
    };

    setReplies((prevReplies) => [...prevReplies, newReply]);
    setDraftReply("");
    setIsReplying(false);
  }

  // Closes the reply box and clears any typed draft
  function handleReplyCancel() {
    setDraftReply("");
    setIsReplying(false);
  }

  return (
    <article className="comment-item">
      <p className="comment-text">{comment.text}</p>

      <button
        type="button"
        className="reply-trigger-button"
        onClick={handleOpenReply}
      >
        Reply
      </button>

      {isReplying && (
        <form className="reply-form" onSubmit={handleReplySubmit}>
          <textarea
            className="comment-textarea"
            rows={2}
            placeholder="Write a reply..."
            value={draftReply}
            onChange={(e) => setDraftReply(e.target.value)}
          />
          <div className="reply-actions">
            <button type="submit" className="primary-button">
              Submit
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={handleReplyCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Each reply is itself a CommentItem, enabling multi-level nesting */}
      {replies.length > 0 && (
        <div className="comment-replies">
          {replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} />
          ))}
        </div>
      )}
    </article>
  );
}

export default CommentItem;
