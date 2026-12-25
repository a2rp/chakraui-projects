import { useContext } from "react";
import { StudioContext } from "./studio-context";

export const useStudio = () => {
    const context = useContext(StudioContext);
    if (!context) throw new Error("useStudio must be used inside StudioProvider");
    return context;
};
