export const WORKSPACE_KEY = "flowboard:workspace:v1";

const initialWorkspace = {
  boards: [
    {
      id: "board-launch",
      name: "Product launch",
      owner: "Alex Morgan",
      description: "Everything we need to ship the spring release.",
      color: "#6d5ce8",
      updatedAt: "2026-12-29T14:20:00.000Z",
      columns: [
        {
          id: "launch-backlog",
          title: "Backlog",
          tasks: [
            { id: "task-brief", title: "Finalize launch brief", priority: "High", assignee: "Alex Morgan", dueDate: "2027-01-12", comments: ["Alex Morgan: The outline is ready for review."] },
            { id: "task-survey", title: "Review customer survey", priority: "Low", assignee: "Jamie Chen", dueDate: "2027-01-15", comments: [] },
          ],
        },
        {
          id: "launch-progress",
          title: "In progress",
          tasks: [
            { id: "task-landing", title: "Build landing page", priority: "High", assignee: "Jamie Chen", dueDate: "2027-01-08", comments: ["Jamie Chen: Hero copy approved."] },
            { id: "task-email", title: "Draft announcement email", priority: "Medium", assignee: "Taylor Brooks", dueDate: "2027-01-10", comments: [] },
          ],
        },
        {
          id: "launch-done",
          title: "Done",
          tasks: [
            { id: "task-audience", title: "Define launch audience", priority: "Medium", assignee: "Alex Morgan", dueDate: "2026-12-20", comments: [] },
          ],
        },
      ],
    },
    {
      id: "board-design",
      name: "Website refresh",
      owner: "Jamie Chen",
      description: "A thoughtful refresh of our marketing site.",
      color: "#e49a52",
      updatedAt: "2026-12-28T10:05:00.000Z",
      columns: [
        { id: "design-ideas", title: "Ideas", tasks: [{ id: "task-research", title: "Collect inspiration", priority: "Low", assignee: "Taylor Brooks", dueDate: "2027-01-18", comments: [] }] },
        { id: "design-doing", title: "In progress", tasks: [{ id: "task-wireframes", title: "Create homepage wireframes", priority: "High", assignee: "Jamie Chen", dueDate: "2027-01-09", comments: [] }] },
        { id: "design-review", title: "Review", tasks: [] },
      ],
    },
    {
      id: "board-growth",
      name: "Growth experiments",
      owner: "Alex Morgan",
      description: "Small bets, meaningful learning.",
      color: "#36a989",
      updatedAt: "2026-12-25T09:30:00.000Z",
      columns: [
        { id: "growth-ideas", title: "Ideas", tasks: [{ id: "task-referral", title: "Explore referral incentives", priority: "Medium", assignee: "Alex Morgan", dueDate: "2027-01-22", comments: [] }] },
        { id: "growth-test", title: "Testing", tasks: [] },
        { id: "growth-learned", title: "Learnings", tasks: [] },
      ],
    },
  ],
  members: [
    { id: "admin@flowboard.app", name: "Alex Morgan", email: "admin@flowboard.app", role: "admin", avatar: "A" },
    { id: "member@flowboard.app", name: "Jamie Chen", email: "member@flowboard.app", role: "member", avatar: "J" },
    { id: "viewer@flowboard.app", name: "Taylor Brooks", email: "viewer@flowboard.app", role: "viewer", avatar: "T" },
    { id: "sam@flowboard.app", name: "Sam Rivera", email: "sam@flowboard.app", role: "member", avatar: "S" },
  ],
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

const workspaceService = {
  getWorkspace() {
    try {
      const stored = window.localStorage.getItem(WORKSPACE_KEY);
      if (!stored) {
        window.localStorage.setItem(WORKSPACE_KEY, JSON.stringify(initialWorkspace));
        return clone(initialWorkspace);
      }
      return JSON.parse(stored);
    } catch (error) {
      console.error("Unable to load the workspace from local storage.", error);
      return clone(initialWorkspace);
    }
  },

  async saveWorkspace(workspace) {
    window.localStorage.setItem(WORKSPACE_KEY, JSON.stringify(workspace));
    return workspace;
  },
};

export default workspaceService;
