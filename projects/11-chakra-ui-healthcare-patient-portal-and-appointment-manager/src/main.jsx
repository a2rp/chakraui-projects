import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import ErrorBoundary from "./components/errorBoundary";
import { Provider } from "./components/ui/provider";
import { PortalProvider } from "./data/portal-provider";
import App from "./App.jsx";

import "./index.css";

createRoot(document.getElementById("root")).render(
    <>
        <Provider>
            <PortalProvider>
                <ErrorBoundary>
                    <BrowserRouter basename={import.meta.env.BASE_URL}>
                        <App />
                    </BrowserRouter>
                </ErrorBoundary>
            </PortalProvider>
        </Provider>
    </>,
);
