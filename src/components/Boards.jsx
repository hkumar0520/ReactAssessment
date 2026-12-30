import { useState } from "react";
import { Link } from "react-router";
import useAuth from "../context/useAuth";
import { useWorkspace } from "../context/WorkspaceContext";

export default function Boards() {
  const { currentUser } = useAuth();
  const { workspace, updateWorkspace } = useWorkspace();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const canEdit = currentUser.role === "admin" || currentUser.role === "member";
  const visibleBoards = workspace.boards.filter((board) =>
    board.name.toLowerCase().includes(search.toLowerCase()),
  );

  async function createBoard(event) {
    event.preventDefault();
    if (!name.trim()) return;

    const id = `board-${Date.now()}`;
    const newBoard = {
      id,
      name: name.trim(),
      owner: currentUser.name,
      description: description.trim(),
      color: "#6558c9",
      columns: [
        { id: `${id}-todo`, title: "To do", tasks: [] },
        { id: `${id}-progress`, title: "In progress", tasks: [] },
        { id: `${id}-done`, title: "Done", tasks: [] },
      ],
    };

    try {
      await updateWorkspace((current) => ({
        ...current,
        boards: [...current.boards, newBoard],
      }));
      setName("");
      setDescription("");
      setShowForm(false);
      setError("");
    } catch {
      setError("Could not create the board. Please try again.");
    }
  }

  return (
    <div className="page-wrap">
      <div className="page-heading">
        <div>
          <h1>Boards</h1>
          <p className="muted">Projects in your workspace.</p>
        </div>
        {canEdit && (
          <button className="button button-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel" : "New board"}
          </button>
        )}
      </div>

      {showForm && (
        <form className="panel create-board" onSubmit={createBoard}>
          <label>
            Board name
            <input value={name} onChange={(event) => setName(event.target.value)} required />
          </label>
          <label>
            Description
            <input value={description} onChange={(event) => setDescription(event.target.value)} />
          </label>
          <button className="button button-primary" type="submit">Create board</button>
          {error && <p className="form-error">{error}</p>}
        </form>
      )}

      <label className="search-box">
        Search boards
        <input
          aria-label="Search boards"
          placeholder="Type a board name"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>

      <div className="boards-grid">
        {visibleBoards.map((board) => {
          let taskCount = 0;
          board.columns.forEach((column) => {
            const status = column.title.toLowerCase();
            if (status !== "done" && status !== "complete") {
              taskCount += column.tasks.length;
            }
          });

          return (
            <Link className="board-card" to={`/boards/${board.id}`} key={board.id}>
              <div className="board-card-cover" style={{ background: board.color }} />
              <div className="board-card-body">
                <h2>{board.name}</h2>
                <p>{board.description}</p>
                <div className="board-card-details">
                  <span>Owner: {board.owner || "Alex Morgan"}</span>
                  <span>{taskCount} open tasks</span>
                </div>
              </div>
            </Link>
          );
        })}
        {!visibleBoards.length && <p>No boards found.</p>}
      </div>
    </div>
  );
}
