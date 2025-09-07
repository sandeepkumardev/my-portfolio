import About from "./pages/About";
import Home from "./pages/Home";

import IDGenerator from "./projects/id-generator";
import Project1 from "./projects/project1";
import Project2 from "./projects/project2";

export const pages = [
  {
    name: "Home",
    path: "/",
    component: Home,
  },
  {
    name: "About",
    path: "/about",
    component: About,
  },
];

export const projects = [
  {
    name: "ID Generator",
    path: "/id-generator",
    component: IDGenerator,
  },
  {
    name: "Project 1",
    path: "/project1",
    component: Project1,
  },
  {
    name: "Project 2",
    path: "/project2",
    component: Project2,
  },
];
