function Comment({ comment, addComment }) {
  return (
    <section>
      <p>{comment}</p>
      <button type="button" onClick={addComment} className="add-comment-button">
        Add Reply
      </button>
      <div className="comment-button">
        <textarea cols="60" rows="10"></textarea>
        <button type="button">Submit</button>
        <button type="button">Cancel</button>
      </div>
    </section>
  );
}

export default Comment;
