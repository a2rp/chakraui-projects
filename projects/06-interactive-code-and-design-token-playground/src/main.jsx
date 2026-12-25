import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import Provider from "./components/ui/provider";
import { StudioProvider } from "./context/StudioContext";
import "./theme.css";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <Provider>
        <StudioProvider>
            <BrowserRouter basename={import.meta.env.BASE_URL}><App /></BrowserRouter>
        </StudioProvider>
    </Provider>,
);
