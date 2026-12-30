import TaskCard from "./TaskCard";

export default function BoardColumn({
  column,
  columnIndex,
  columnCount,
  canEdit,
  onOpenTask,
  onMoveTask,
}) {
  return (
    <section className="kanban-column">
      <div className="column-heading">
        <h2>{column.title}</h2>
        <span>{column.tasks.length}</span>
      </div>

      <div className="column-tasks">
        {column.tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            canEdit={canEdit}
            canMoveLeft={columnIndex > 0}
            canMoveRight={columnIndex < columnCount - 1}
            onOpen={() => onOpenTask(task.id)}
            onMoveLeft={() => onMoveTask(task, columnIndex, -1)}
            onMoveRight={() => onMoveTask(task, columnIndex, 1)}
          />
        ))}
      </div>
    </section>
  );
}
