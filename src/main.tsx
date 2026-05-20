import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import CreatorPortfolio from "./CreatorPortfolio.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CreatorPortfolio />
  </StrictMode>,
);
