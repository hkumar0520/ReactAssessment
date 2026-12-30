import workspaceService from "./workspaceService";

const SESSION_KEY = "flowboard:session:v1";

const demoUsers = {
  "admin@flowboard.app": { name: "Alex Morgan", role: "admin" },
  "member@flowboard.app": { name: "Jamie Chen", role: "member" },
  "viewer@flowboard.app": { name: "Taylor Brooks", role: "viewer" },
};

const authService = {
  getCurrentUser() {
    try {
      const savedUser = localStorage.getItem(SESSION_KEY);
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      console.error("Unable to restore the saved session.", error);
      return null;
    }
  },

  login(email, password) {
    if (!email.trim() || !password) {
      throw new Error("Enter your email and password to continue.");
    }

    const normalizedEmail = email.trim().toLowerCase();
    const demoUser = demoUsers[normalizedEmail];
    const member = workspaceService.getWorkspace().members.find(
      (item) => item.email === normalizedEmail,
    );
    let name = normalizedEmail.split("@")[0];
    let role = demoUser ? demoUser.role : "member";

    if (demoUser) {
      name = demoUser.name;
    }

    if (member) role = member.role;

    const user = {
      id: normalizedEmail,
      name,
      email: normalizedEmail,
      role,
      avatar: name.charAt(0).toUpperCase(),
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return user;
  },

  logout() {
    localStorage.removeItem(SESSION_KEY);
  },

  updateProfile(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    return user;
  },
};

export default authService;
