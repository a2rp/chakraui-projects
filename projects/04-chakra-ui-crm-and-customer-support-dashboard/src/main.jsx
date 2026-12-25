import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";

import ErrorBoundary from "./components/errorBoundary";
import App from "./App.jsx";

import "./theme.css";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <>
        <ErrorBoundary>
            <ChakraProvider value={defaultSystem}>
                <BrowserRouter basename={import.meta.env.BASE_URL}>
                    <App />
                </BrowserRouter>
            </ChakraProvider>
        </ErrorBoundary>
    </>,
);
