// import { useState } from "react";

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

// A tiny ID generator. Every comment and reply gets a unique number, so we
// always have a stable `key` and can find a comment by id later.
import { useState } from "react";

function Comment({ comment, onReply }) {
  // Is this comment's reply form open?
  const [isReplying, setIsReplying] = useState(false);

  // Controlled draft for this comment's reply textarea.
  const [draft, setDraft] = useState("");

  function openReplyForm() {
    setIsReplying(true);
  }

  function cancelReply() {
    setDraft("");
    setIsReplying(false);
  }

  function submitReply(event) {
    // Stop the browser from reloading the page on form submit.
    event.preventDefault();

    const trimmed = draft.trim();
    if (!trimmed) return;

    // Tell the parent (NestedComments) to insert this reply under our id.
    onReply(comment.id, trimmed);

    // Reset the local form.
    setDraft("");
    setIsReplying(false);
  }

  return (
    <section className="comment">
      <p>{comment.text}</p>

      <button
        type="button"
        className="add-comment-button"
        onClick={openReplyForm}
      >
        Add Reply
      </button>

      {isReplying && (
        <form className="comment-reply-form" onSubmit={submitReply}>
          <textarea
            cols={20}
            rows={2}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            aria-label={`Reply to: ${comment.text}`}
          />
          <button type="submit">Submit</button>
          <button type="button" onClick={cancelReply}>
            Cancel
          </button>
        </form>
      )}

      {/* Recursion: each reply is itself a Comment. This is what makes it nested. */}
      {comment.replies.map((reply) => (
        <Comment key={reply.id} comment={reply} onReply={onReply} />
      ))}
    </section>
  );
}

export default Comment;
