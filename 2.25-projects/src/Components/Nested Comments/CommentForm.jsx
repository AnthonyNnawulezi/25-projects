import { useState } from "react";

// A small form with a text box and buttons.
// We use it for BOTH "new comment" and "reply", so we only write this logic once.
//
// Props (the settings the parent gives us):
//   label       - hint text for the box, e.g. "Write a reply"
//   submitLabel - text on the main button, e.g. "Add Comment"
//   onSubmit    - function to call with the text when the form is submitted
//   onCancel    - optional function; if given, a Cancel button is shown
function CommentForm({ label, submitLabel, onSubmit, onCancel }) {
  // The text currently typed in the box
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page

    const trimmedText = text.trim(); // remove spaces from both ends
    if (trimmedText === "") return; // ignore empty comments

    onSubmit(trimmedText); // give the text to the parent
    setText(""); // clear the box, ready for the next comment
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <textarea
        value={text} // the box always shows what is in state
        onChange={(event) => setText(event.target.value)}
        placeholder={label}
        aria-label={label} // lets screen readers announce what the box is for
        rows={2}
        cols={20}
      />
      <button type="submit">{submitLabel}</button>

      {/* Only show Cancel when the parent gave us an onCancel function */}
      {onCancel && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default CommentForm;
