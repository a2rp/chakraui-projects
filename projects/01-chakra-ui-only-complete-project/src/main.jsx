import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "./components/ui/provider";
import ErrorBoundary from "./components/errorBoundary";
import App from "./App.jsx";
import { TaskflowProvider } from "./state/TaskflowContext.jsx";

createRoot(document.getElementById("root")).render(
    <Provider>
        <ErrorBoundary>
            <BrowserRouter basename={import.meta.env.BASE_URL}>
                <TaskflowProvider>
                    <App />
                </TaskflowProvider>
            </BrowserRouter>
        </ErrorBoundary>
    </Provider>,
);
