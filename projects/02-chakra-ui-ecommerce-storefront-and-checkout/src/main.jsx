import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { StoreProvider } from "./context/StoreContext";

import ErrorBoundary from "./components/errorBoundary";
import App from "./App.jsx";

import "./theme.css";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <>
        <StoreProvider>
            <ChakraProvider value={defaultSystem}>
                <ErrorBoundary>
                    <BrowserRouter basename={import.meta.env.BASE_URL}>
                        <App />
                    </BrowserRouter>
                </ErrorBoundary>
            </ChakraProvider>
        </StoreProvider>
    </>,
);
