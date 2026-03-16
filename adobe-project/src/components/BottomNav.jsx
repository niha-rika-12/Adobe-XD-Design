import { useNavigate } from "react-router-dom";

function BottomNav({ pageIndex }) {

  const navigate = useNavigate();

  const pages = [
    "/",
    "/login",
    "/signup",
    "/profile"
  ];

  const nextPage = () => {
    if (pageIndex < pages.length - 1) {
      navigate(pages[pageIndex + 1]);
    }
  };

  const prevPage = () => {
    if (pageIndex > 0) {
      navigate(pages[pageIndex - 1]);
    }
  };

  return (
    <div className="bottom-nav">

      <span onClick={() => navigate("/")}>🏠</span>

      <span onClick={prevPage}>{"<"}</span>

      <span>{pageIndex + 1} / 4</span>

      <span onClick={nextPage}>{">"}</span>

    </div>
  );
}

export default BottomNav;