import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { captureLeadSource } from "./lib/leadSource";

captureLeadSource();

createRoot(document.getElementById("root")!).render(<App />);
