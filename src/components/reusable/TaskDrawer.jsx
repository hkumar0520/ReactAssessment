export default function TaskDrawer({
  task,
  column,
  canEdit,
  userId,
  commentText,
  onCommentChange,
  onAddComment,
  onDeleteComment,
  onClose,
}) {
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="task-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-drawer-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-heading">
          <h2 id="task-drawer-title">{task.title}</h2>
          <button onClick={onClose} type="button">Close</button>
        </div>
        <p>List: {column?.title}</p>
        <p>Assigned to: {task.assignee || "Unassigned"}</p>
        <h3>Comments</h3>

        <div className="comment-list">
          {(task.comments || []).map((comment, index) => {
            const isOldComment = typeof comment === "string";
            const parts = isOldComment ? comment.split(": ") : [];
            const author = isOldComment
              ? parts.length > 1 ? parts[0] : "Previous comment"
              : comment.author;
            const text = isOldComment
              ? parts.length > 1 ? parts.slice(1).join(": ") : comment
              : comment.text;

            return (
              <div className="comment-item" key={comment.id || index}>
                <div><strong>{author}</strong><p>{text}</p></div>
                {!isOldComment && canEdit && comment.userId === userId && (
                  <button
                    onClick={() => onDeleteComment(comment.id)}
                    type="button"
                  >
                    Delete
                  </button>
                )}
              </div>
            );
          })}
          {!task.comments?.length && <p>No comments yet.</p>}
        </div>

        {canEdit && (
          <form className="comment-form" onSubmit={onAddComment}>
            <input
              aria-label="Write a comment"
              placeholder="Write a comment"
              value={commentText}
              onChange={(event) => onCommentChange(event.target.value)}
            />
            <button type="submit">Send</button>
          </form>
        )}
      </aside>
    </div>
  );
}
