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

import { useState } from "react";
import CommentForm from "./CommentForm";

// Shows ONE comment, its "Add Reply" button, and all of its replies.
// Each reply is shown by another <Comment />, so replies can have their own
// replies, and those can have replies too (this is called "recursion").
function Comment({ text }) {
  // Is the reply form open right now?
  const [isReplying, setIsReplying] = useState(false);
  // Replies to THIS comment. Each reply is an object: { id, text }
  const [replies, setReplies] = useState([]);

  function addReply(replyText) {
    // Give every reply its own unique id so React can tell them apart
    const newReply = { id: crypto.randomUUID(), text: replyText };

    // Copy the old replies and add the new one at the end
    setReplies((previousReplies) => [...previousReplies, newReply]);
    setIsReplying(false); // close the form
  }

  return (
    <article className="comment">
      <p className="comment-text">{text}</p>

      <button
        type="button"
        className="reply-button"
        onClick={() => setIsReplying(true)}
      >
        Add Reply
      </button>

      {/* Show the form only while the user is replying */}
      {isReplying && (
        <CommentForm
          label="Write a reply"
          submitLabel="Submit"
          onSubmit={addReply}
          onCancel={() => setIsReplying(false)}
        />
      )}

      {/* Only draw the replies box if there is at least one reply */}
      {replies.length > 0 && (
        <div className="replies">
          {replies.map((reply) => (
            // The key goes on the OUTERMOST element inside map()
            <Comment key={reply.id} text={reply.text} />
          ))}
        </div>
      )}
    </article>
  );
}

export default Comment;
