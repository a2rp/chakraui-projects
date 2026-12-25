import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { CRMProvider } from "./context/CRMContext";

import ErrorBoundary from "./components/errorBoundary";
import App from "./App.jsx";

import "./theme.css";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <>
        <ErrorBoundary>
            <ChakraProvider value={defaultSystem}>
                <CRMProvider>
                    <BrowserRouter basename={import.meta.env.BASE_URL}>
                        <App />
                    </BrowserRouter>
                </CRMProvider>
            </ChakraProvider>
        </ErrorBoundary>
    </>,
);
