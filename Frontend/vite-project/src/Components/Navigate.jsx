import { useNavigate, useLocation } from "react-router-dom";

function Navigate() {
  const navigate = useNavigate();
  const location = useLocation();

  const btns = [
    { id: 1, name: "Chat", path: "/" },
    { id: 2, name: "Alluser", path: "/alluser" },
  ];

  return (
    <div className="w-full h-full flex gap-4 mt-2">
      {btns.map((btn) => (
        <button
          key={btn.id}
          onClick={() => navigate(btn.path)}
          className={`btn btn-sm sm:btn-md ${
            location.pathname === btn.path ? "btn-accent" : ""
          }`}
        >
          {btn.name}
        </button>
      ))}
    </div>
  );
}

export default Navigate;
