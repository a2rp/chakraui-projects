import { useEffect, useMemo, useState } from "react";
import { TaskflowContext } from "./taskflowContext";
import { clearSavedState, createInitialState, loadState, saveState } from "./storage";

export function TaskflowProvider({ children }) {
    const [state, setState] = useState(loadState);

    useEffect(() => {
        saveState(state);
    }, [state]);

    const value = useMemo(() => ({
        ...state,
        resetDemo: () => {
            clearSavedState();
            setState(createInitialState());
        },
        addIssue: (issue) => setState((current) => ({ ...current, issues: [issue, ...current.issues] })),
        updateIssue: (issueId, changes) => setState((current) => ({ ...current, issues: current.issues.map((issue) => issue.id === issueId ? { ...issue, ...changes } : issue) })),
        deleteIssue: (issueId) => setState((current) => ({ ...current, issues: current.issues.filter((issue) => issue.id !== issueId) })),
        addProject: (project) => setState((current) => ({ ...current, projects: [project, ...current.projects] })),
        updateProject: (projectId, changes) => setState((current) => ({ ...current, projects: current.projects.map((project) => project.id === projectId ? { ...project, ...changes } : project) })),
        deleteProject: (projectId) => setState((current) => ({ ...current, projects: current.projects.filter((project) => project.id !== projectId), issues: current.issues.filter((issue) => issue.projectId !== projectId) })),
    }), [state]);

    return <TaskflowContext.Provider value={value}>{children}</TaskflowContext.Provider>;
}
