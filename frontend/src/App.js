import React, { useState } from "react";
import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import { ThemeProvider } from "./context/ThemeContext";
import { CustomCursor } from "./components/CustomCursor";
import { LoadingScreen } from "./components/LoadingScreen";

import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <ThemeProvider>
      <div className="App">
        {!loaded && (
          <LoadingScreen
            onDone={() => setLoaded(true)}
          />
        )}

        <CustomCursor />

        <Toaster
          position="bottom-right"
          theme="dark"
          toastOptions={{
            style: {
              background: "#101010",
              border: "1px solid #252525",
              color: "#F5F5F5",
            },
          }}
        />

        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/work/:id"
              element={<ProjectDetail />}
            />
          </Routes>
        </BrowserRouter>
      </div>
    </ThemeProvider>
  );
}

export default App;