import { Link } from "react-router";
import useAuth from "../context/useAuth";
import { useWorkspace } from "../context/WorkspaceContext";

export default function Home() {
  const { currentUser } = useAuth();
  const { workspace } = useWorkspace();
  const tasks = [];

  workspace.boards.forEach((board) => {
    board.columns.forEach((column) => {
      column.tasks.forEach((task) => {
        tasks.push({
          ...task,
          boardId: board.id,
          boardName: board.name,
          columnName: column.title,
          isDone: column.title.toLowerCase() === "done",
        });
      });
    });
  });

  const openTasks = tasks.filter((task) => !task.isDone);
  const completedTasks = tasks.filter((task) => task.isDone);
  const upcomingTasks = openTasks.slice(0, 4);

  return (
    <div className="page-wrap">
      <div className="welcome-row">
        <div>
          <h1>Welcome, {currentUser.name}</h1>
          <p className="muted">{new Date().toLocaleDateString()}</p>
        </div>
        <Link className="button button-primary" to="/boards">View boards</Link>
      </div>

      <section className="stats-grid">
        <div className="stat-card">
          <span>Boards</span>
          <strong>{workspace.boards.length}</strong>
        </div>
        <div className="stat-card">
          <span>Open tasks</span>
          <strong>{openTasks.length}</strong>
        </div>
        <div className="stat-card">
          <span>Completed tasks</span>
          <strong>{completedTasks.length}</strong>
        </div>
        <div className="stat-card">
          <span>Team members</span>
          <strong>{workspace.members.length}</strong>
        </div>
      </section>

      <div className="home-grid">
        <section className="panel">
          <h2>Your boards</h2>
          {workspace.boards.map((board) => (
            <Link className="board-list-item" to={`/boards/${board.id}`} key={board.id}>
              <span className="board-color" style={{ background: board.color }} />
              <span className="board-list-copy">
                <strong>{board.name}</strong>
                <small>{board.description}</small>
              </span>
            </Link>
          ))}
        </section>

        <section className="panel">
          <h2>Upcoming tasks</h2>
          {upcomingTasks.map((task) => (
            <Link className="upcoming-item" to={`/boards/${task.boardId}`} key={task.id}>
              <span className="upcoming-copy">
                <strong>{task.title}</strong>
                <small>{task.boardName} · {task.columnName}</small>
              </span>
            </Link>
          ))}
          {!upcomingTasks.length && <p>You have no open tasks.</p>}
        </section>
      </div>
    </div>
  );
}
