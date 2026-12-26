import { useContext } from "react";
import { PreferencesContext } from "../components/ui/preferences";

export function useStudioPreferences() {
    const value = useContext(PreferencesContext);
    if (!value) throw new Error("useStudioPreferences must be used inside Provider");
    return value;
}
