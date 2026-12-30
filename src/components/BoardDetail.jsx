import { useState } from "react";
import { Link, useParams } from "react-router";
import BoardColumn from "./reusable/BoardColumn";
import TaskDrawer from "./reusable/TaskDrawer";
import useAuth from "../context/useAuth";
import { useWorkspace } from "../context/WorkspaceContext";

function updateBoard(workspace, boardId, update) {
  return {
    ...workspace,
    boards: workspace.boards.map((board) =>
      board.id === boardId ? update(board) : board,
    ),
  };
}

function updateTask(workspace, boardId, taskId, update) {
  return updateBoard(workspace, boardId, (board) => ({
    ...board,
    columns: board.columns.map((column) => ({
      ...column,
      tasks: column.tasks.map((task) =>
        task.id === taskId ? update(task) : task,
      ),
    })),
  }));
}

export default function BoardDetail() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const { workspace, updateWorkspace } = useWorkspace();
  const board = workspace.boards.find((item) => item.id === id);

  const [activeTaskId, setActiveTaskId] = useState(null);
  const [taskTitle, setTaskTitle] = useState("");
  const [columnId, setColumnId] = useState("");
  const [commentText, setCommentText] = useState("");
  const [error, setError] = useState("");
  const canEdit = currentUser.role === "admin" || currentUser.role === "member";

  let activeTask = null;
  let activeColumn = null;
  if (board) {
    board.columns.forEach((column) => {
      const task = column.tasks.find((item) => item.id === activeTaskId);
      if (task) {
        activeTask = task;
        activeColumn = column;
      }
    });
  }

  async function saveChange(change) {
    setError("");
    try {
      await updateWorkspace(change);
      return true;
    } catch {
      setError("Could not save your change. Please try again.");
      return false;
    }
  }

  async function addTask(event) {
    event.preventDefault();
    if (!taskTitle.trim()) return;

    const task = {
      id: `task-${Date.now()}`,
      title: taskTitle.trim(),
      assignee: currentUser.name,
      comments: [],
    };
    const targetColumn = columnId || board.columns[0].id;

    const saved = await saveChange((current) =>
      updateBoard(current, id, (item) => ({
        ...item,
        columns: item.columns.map((column) =>
          column.id === targetColumn
            ? { ...column, tasks: [...column.tasks, task] }
            : column,
        ),
      })),
    );

    if (saved) {
      setTaskTitle("");
      setColumnId("");
    }
  }

  async function moveTask(task, fromIndex, direction) {
    const toIndex = fromIndex + direction;
    if (!board.columns[toIndex]) return;

    await saveChange((current) =>
      updateBoard(current, id, (item) => ({
        ...item,
        columns: item.columns.map((column, index) => {
          if (index === fromIndex) {
            return {
              ...column,
              tasks: column.tasks.filter((taskItem) => taskItem.id !== task.id),
            };
          }
          if (index === toIndex) {
            return { ...column, tasks: [...column.tasks, task] };
          }
          return column;
        }),
      })),
    );
  }

  async function addComment(event) {
    event.preventDefault();
    if (!commentText.trim() || !activeTask) return;

    const comment = {
      id: `comment-${Date.now()}`,
      userId: currentUser.id,
      author: currentUser.name,
      text: commentText.trim(),
    };

    const saved = await saveChange((current) =>
      updateTask(current, id, activeTask.id, (task) => ({
        ...task,
        comments: [...(task.comments || []), comment],
      })),
    );

    if (saved) setCommentText("");
  }

  async function deleteComment(commentId) {
    await saveChange((current) =>
      updateTask(current, id, activeTask.id, (task) => ({
        ...task,
        comments: (task.comments || []).filter(
          (comment) => typeof comment === "string" || comment.id !== commentId,
        ),
      })),
    );
  }

  if (!board) {
    return (
      <div className="page-wrap panel">
        <h1>Board not found</h1>
        <Link to="/boards">Back to boards</Link>
      </div>
    );
  }

  const taskCount = board.columns.reduce(
    (count, column) => count + column.tasks.length,
    0,
  );

  return (
    <div className="page-wrap">
      <p className="breadcrumbs"><Link to="/boards">Boards</Link> / {board.name}</p>
      <div className="board-detail-heading">
        <div>
          <h1>{board.name}</h1>
          <p className="muted">{board.description}</p>
        </div>
        <span>{taskCount} tasks · Owner: {board.owner || "Alex Morgan"}</span>
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      {canEdit && (
        <form className="add-task-form" onSubmit={addTask}>
          <input
            aria-label="New task title"
            placeholder="New task"
            value={taskTitle}
            onChange={(event) => setTaskTitle(event.target.value)}
          />
          <select
            aria-label="Task column"
            value={columnId || board.columns[0].id}
            onChange={(event) => setColumnId(event.target.value)}
          >
            {board.columns.map((column) => (
              <option key={column.id} value={column.id}>{column.title}</option>
            ))}
          </select>
          <button type="submit">Add task</button>
        </form>
      )}

      <div className="kanban-board">
        {board.columns.map((column, index) => (
          <BoardColumn
            key={column.id}
            column={column}
            columnIndex={index}
            columnCount={board.columns.length}
            canEdit={canEdit}
            onOpenTask={setActiveTaskId}
            onMoveTask={moveTask}
          />
        ))}
      </div>

      {activeTask && (
        <TaskDrawer
          task={activeTask}
          column={activeColumn}
          canEdit={canEdit}
          userId={currentUser.id}
          commentText={commentText}
          onCommentChange={setCommentText}
          onAddComment={addComment}
          onDeleteComment={deleteComment}
          onClose={() => setActiveTaskId(null)}
        />
      )}
    </div>
  );
}
