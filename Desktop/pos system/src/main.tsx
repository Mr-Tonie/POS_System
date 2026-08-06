import { createRoot } from "react-dom/client";
import App from "./app/App";
import "./styles/index.css";

// Add error handling for production
const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Failed to find the root element");
}

// Enable React StrictMode for better development experience
createRoot(rootElement).render(<App />);

// Optional: Log app initialization in development
if (import.meta.env.DEV) {
  console.log(" NovaPOS running in development mode");
}
