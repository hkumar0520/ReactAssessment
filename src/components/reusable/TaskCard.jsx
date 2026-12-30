export default function TaskCard({
  task,
  canEdit,
  canMoveLeft,
  canMoveRight,
  onOpen,
  onMoveLeft,
  onMoveRight,
}) {
  return (
    <article className="task-card">
      <button className="task-card-open" type="button" onClick={onOpen}>
        {task.title}
      </button>
      <div className="task-card-bottom">
        <span>{task.assignee || "Unassigned"}</span>
        <button type="button" onClick={onOpen}>
          Comments ({task.comments?.length || 0})
        </button>
      </div>
      {canEdit && (
        <div className="task-card-bottom">
          <button disabled={!canMoveLeft} onClick={onMoveLeft} type="button">
            Move left
          </button>
          <button disabled={!canMoveRight} onClick={onMoveRight} type="button">
            Move right
          </button>
        </div>
      )}
    </article>
  );
}
