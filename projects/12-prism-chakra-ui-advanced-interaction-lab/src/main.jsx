import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import ErrorBoundary from "./components/errorBoundary";
import App from "./App.jsx";
import { Provider } from "./components/ui/provider";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <>
        <ErrorBoundary>
            <Provider>
                <BrowserRouter basename={import.meta.env.BASE_URL}>
                    <App />
                </BrowserRouter>
            </Provider>
        </ErrorBoundary>
    </>,
);
