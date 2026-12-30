import { createContext, useContext, useEffect, useState } from "react";
import workspaceService, { WORKSPACE_KEY } from "../services/workspaceService";

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const [workspace, setWorkspace] = useState(() => workspaceService.getWorkspace());

  useEffect(() => {
    function handleStorageChange(event) {
      if (event.key === WORKSPACE_KEY && event.newValue) {
        setWorkspace(JSON.parse(event.newValue));
      }
    }

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const updateWorkspace = async (updater) => {
    const previous = workspace;
    const next = updater(previous);
    setWorkspace(next);
    try {
      await workspaceService.saveWorkspace(next);
    } catch (error) {
      setWorkspace(previous);
      throw error;
    }
  };

  return (
    <WorkspaceContext.Provider value={{ workspace, updateWorkspace }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error("useWorkspace must be used within a WorkspaceProvider.");
  return context;
}
