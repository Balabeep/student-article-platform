import { Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "./Navbar";   // 👈 IMPORT IT

export default function Layout() {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <Navbar user={user} />   {/* 👈 USE IT HERE */}
      <div className="p-4">
        <Outlet />
      </div>
    </div>
  );
}