import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "./components/ui/provider";
import { initializeTheme } from "./components/ui/theme";
import ErrorBoundary from "./components/errorBoundary";
import App from "./App.jsx";
import { TaskflowProvider } from "./state/TaskflowContext.jsx";
import { ToastProvider } from "./state/ToastProvider.jsx";

initializeTheme();

createRoot(document.getElementById("root")).render(
    <Provider>
        <ErrorBoundary>
            <BrowserRouter basename={import.meta.env.BASE_URL}>
                <TaskflowProvider>
                    <ToastProvider>
                        <App />
                    </ToastProvider>
                </TaskflowProvider>
            </BrowserRouter>
        </ErrorBoundary>
    </Provider>,
);
