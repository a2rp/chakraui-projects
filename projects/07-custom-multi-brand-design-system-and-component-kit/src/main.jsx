import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ChakraProvider } from "@chakra-ui/react";
import App from "./App";
import { BrandThemeProvider } from "./theme/BrandThemeProvider";
import { system } from "./theme/system";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <ChakraProvider value={system}>
        <BrandThemeProvider>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </BrandThemeProvider>
    </ChakraProvider>,
);
