import { Toolbar } from "@mui/material";
import { Link } from "react-router-dom";
import { useThemeContext } from "../context/ThemeContext";
import "./_navbar.scss"

export const Navbar = () => {
  const { toggleTheme } = useThemeContext();

  return (
    <div className="appbar">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <div className="brand">CourseFlow</div>

        <ul className="nav-actions">
          <li className="button">
            <Link to="/">Dashboard</Link>
          </li>
          <li className="button">
            <Link to="/courses">Courses</Link>
          </li>
          <li className="button">
            <Link to="/quiz">Quiz</Link>
          </li>
          <li className="button">
            <button onClick={toggleTheme}>Toggle</button>
          </li>
        </ul>
      </Toolbar>
    </div>
  );
};
