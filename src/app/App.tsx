// Modules
import { useState } from "react";

// Style
import "../App.css";

// Pages
// import UserPage from "$/features/users/pages/UserPage";
import DogsPage from "$/features/dogs/pages/DogsPage";
import BooksPage from "$/features/books/pages/BooksPage";
import ProjectsPage from "$/features/projects/pages/ProjectsPage";
import CoursesPage from "$/features/courses/pages/CoursesPage";

export function App() {
  const [page, setPage] = useState("activities");

  return (
    <div>
      <CoursesPage />
    </div>
  );
}
