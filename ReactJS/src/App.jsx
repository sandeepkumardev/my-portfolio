import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./styles/App.scss";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import { pages, projects } from "./data";
import { useAppStore } from "./store/app.store";

const App = () => {
  const { sidebar, toggleSidebar } = useAppStore();
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <div className={`mobile-sidebar ${sidebar ? "open-sidebar" : ""}`} onClick={() => toggleSidebar()}>
          <Sidebar />
        </div>

        <div className="container">
          <div className="desktop-sidebar">
            <Sidebar />
          </div>

          <div className="main">
            <Routes>
              {pages.map((link, index) => (
                <Route key={index} path={link.path} element={<link.component />} />
              ))}
              {projects.map((link, index) => (
                <Route key={index} path={link.path} element={<link.component />} />
              ))}
            </Routes>
          </div>
        </div>

        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;
