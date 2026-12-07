import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App.jsx";
import Add_Transaction from "./components/Add_Transaction.jsx";
import { FinanceProvider } from "./context/FinanceContext.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <FinanceProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/transaction" element={<Add_Transaction />} />
        </Routes>
      </FinanceProvider>
    </BrowserRouter>
  </StrictMode>,
);
