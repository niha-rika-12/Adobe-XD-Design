import { useNavigate } from "react-router-dom";

function TopBar({ page }) {

  const navigate = useNavigate();

  return (
    <div className="top-bar">

      <span className="menu-icon">☰</span>

      <span
        className="devtask"
        onClick={() => navigate("/")}
        style={{ cursor: "pointer" }}
      >
        devtask
      </span>

      <span> &gt; </span>

      <span>{page}</span>

    </div>
  );
}

export default TopBar;