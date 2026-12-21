import { useState } from "react";
import CommentForm from "./CommentForm";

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

// Shows ONE comment, its "Add Reply" button, and all of its replies.
// Each reply is shown by another <Comment />, so replies can have their own
// replies, and those can have replies too (this is called "recursion").

function Comment({ comment }) {
  // Determine whether the reply form is visible.
  const [isReplying, setIsReplying] = useState(false);

  // Store the text entered into the reply textarea.
  const [replyText, setReplyText] = useState("");

  // Store replies belonging to this specific comment.
  const [replies, setReplies] = useState([]);

  // Display the reply form.
  function handleOpenReplyForm() {
    setIsReplying(true);
  }

  // Submit a new reply.
  function handleSubmitReply(event) {
    // Prevent the browser's default form submission.
    event.preventDefault();

    // Remove unnecessary whitespace.
    const trimmedReply = replyText.trim();

    // Prevent empty replies from being submitted.
    if (!trimmedReply) return;

    // Create a reply with its own unique ID.
    const newReply = {
      id: crypto.randomUUID(),
      text: trimmedReply,
    };

    // Add the new reply to this comment's replies.
    setReplies((previousReplies) => [...previousReplies, newReply]);

    // Clear and close the reply form.
    setReplyText("");
    setIsReplying(false);
  }

  // Discard the unfinished reply.
  function handleCancelReply() {
    setReplyText("");
    setIsReplying(false);
  }

  return (
    <article className="comment">
      {/* Display the comment's text. */}
      <p className="comment-text">{comment.text}</p>

      {/* Show the reply button when the form is closed. */}
      {!isReplying && (
        <button
          type="button"
          className="reply-button"
          onClick={handleOpenReplyForm}
        >
          Add Reply
        </button>
      )}

      {/* Display the reply form when requested. */}
      {isReplying && (
        <form className="reply-form" onSubmit={handleSubmitReply}>
          <label htmlFor={`reply-${comment.id}`}>Write a reply</label>

          <textarea
            id={`reply-${comment.id}`}
            rows={2}
            value={replyText}
            placeholder="Write your reply..."
            onChange={(event) => setReplyText(event.target.value)}
          />

          <div className="reply-actions">
            <button
              className="submit-reply-button"
              type="submit"
              disabled={!replyText.trim()}
            >
              Submit
            </button>

            <button
              className="cancel-reply-button"
              type="button"
              onClick={handleCancelReply}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Recursively render replies as independent comments. */}
      {replies.length > 0 && (
        <div className="comment-replies">
          {replies.map((reply) => (
            <Comment key={reply.id} comment={reply} />
          ))}
        </div>
      )}
    </article>
  );
}

export default Comment;
