import { createRoot } from "react-dom/client";
import App from "./App";
import '/index.css'
import { StrictMode } from "react";
import ContextProvider from "./context/ContextProvider";

createRoot(document.querySelector("#root"))
.render(
    <StrictMode>
        <ContextProvider>
            <App/>
        </ContextProvider>
    </StrictMode>
)