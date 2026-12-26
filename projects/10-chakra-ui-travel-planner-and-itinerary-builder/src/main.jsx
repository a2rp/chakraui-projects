import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { Provider } from "./components/ui/provider";
import { TripsProvider } from "./data/trips";

createRoot(document.getElementById("root")).render(
    <Provider>
        <TripsProvider>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </TripsProvider>
    </Provider>,
);
