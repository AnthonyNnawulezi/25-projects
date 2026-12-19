import { useState } from "react";

// function Comment({ singleComment }) {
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

export default Comment;
