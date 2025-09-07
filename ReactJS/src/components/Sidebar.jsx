import React from "react";
import "../styles/sidebar.scss";
import { Link } from "react-router-dom";
import { pages, projects } from "../data";
import { PanelRightOpen } from "lucide-react";
import { useAppStore } from "../store/app.store";

const Sidebar = () => {
  const { toggleSidebar } = useAppStore();
  return (
    <div className="sidebar" onClick={(e) => e.stopPropagation()}>
      <div className="sidebar-header">
        <PanelRightOpen onClick={toggleSidebar} />
      </div>
      <div className="block">
        <h3>Pages</h3>
        {/* <span className="divider" /> */}
        <div className="links">
          {pages.map((link, index) => (
            <Link key={index} to={link.path}>
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="block">
        <h3>Projects</h3>
        {/* <span className="divider" /> */}
        <div className="links">
          {projects.map((link, index) => (
            <Link key={index} to={link.path}>
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
