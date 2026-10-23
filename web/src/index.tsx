import "@fontsource-variable/figtree";
import "./global.css";

import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import reportWebVitals from "./reportWebVitals";

const container = document.getElementById("root");
if (!container) throw new Error("Missing #root element in index.html");

createRoot(container).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);

reportWebVitals();
