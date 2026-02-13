import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Analytics Dashboard</h1>

<div className="flex gap-4 items-center">

  {user?.role === "Teacher" && (
    <>
      <Link
        to="/teacher"
        className="hover:underline"
      >
        Dashboard
      </Link>
      <Link
        to="/teacher/create"
        className="bg-green-500 px-3 py-1 rounded text-white hover:bg-green-600"
      >
        + Create Article
      </Link>
    </>
  )}

  {user?.role === "Student" && (
    <>
      <Link
        to="/student"
        className="hover:underline"
      >
        Dashboard
      </Link>

      <Link
        to="/articles"
        className="hover:underline"
      >
        Articles
      </Link>
    </>
  )}

<button
  onClick={logout}
  className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
>
  Logout
</button>

</div>
    </nav>
  );
}