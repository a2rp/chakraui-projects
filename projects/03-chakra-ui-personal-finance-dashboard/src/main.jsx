import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import FinanceProvider from "./context/FinanceContext";

import ErrorBoundary from "./components/errorBoundary";
import App from "./App.jsx";

import "./theme.css";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <>
        <ChakraProvider value={defaultSystem}>
            <ErrorBoundary>
                <FinanceProvider>
                    <BrowserRouter basename={import.meta.env.BASE_URL}>
                        <App />
                    </BrowserRouter>
                </FinanceProvider>
            </ErrorBoundary>
        </ChakraProvider>
    </>,
);
