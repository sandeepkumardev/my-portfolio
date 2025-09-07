import React from "react";
import "../styles/Navbar.scss";
import { useAppStore } from "../store/app.store";
import { PanelRightClose } from "lucide-react";

const Navbar = () => {
  const { toggleSidebar } = useAppStore();
  return (
    <div className="navbar">
      <PanelRightClose className="toggle-sidebar" onClick={toggleSidebar} />
      <h1>My Portfolio</h1>
    </div>
  );
};

export default Navbar;
