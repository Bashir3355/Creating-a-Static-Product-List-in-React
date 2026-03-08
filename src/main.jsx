// Import React
import React from "react";

// Import ReactDOM for rendering
import ReactDOM from "react-dom/client";

// Import the main App component
import App from "./App";

// Import global styles
import "./index.css";

// Render the App component into the root HTML element
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);