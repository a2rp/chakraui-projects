import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import ErrorBoundary from "./components/errorBoundary";
import Provider from "./components/ui/provider";
import { LearningProvider } from "./context/LearningContext";
import App from "./App.jsx";

import "./theme.css";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <>
        <Provider>
            <LearningProvider>
                <ErrorBoundary>
                    <BrowserRouter basename={import.meta.env.BASE_URL}>
                        <App />
                    </BrowserRouter>
                </ErrorBoundary>
            </LearningProvider>
        </Provider>
    </>,
);
