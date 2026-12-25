import { createContext, useContext } from "react";

export const TaskflowContext = createContext(null);

export function useTaskflow() {
    const context = useContext(TaskflowContext);
    if (!context) throw new Error("useTaskflow must be used inside TaskflowProvider");
    return context;
}
