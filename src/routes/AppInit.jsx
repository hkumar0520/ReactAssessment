import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router";
import Boards from "../components/Boards";
import BoardDetail from "../components/BoardDetail";
import Home from "../components/Home";
import NotFound from "../components/NotFound";
import Profile from "../components/Profile";
import SignIn from "../components/SignIn";
import Teams from "../components/Teams";
import useAuth from "../context/useAuth";
import MainLayout from "../ui/MainLayout";

function RequireAuth({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) return <div className="loading-screen">Loading your workspace…</div>;
  return isAuthenticated ? children : <Navigate to="/sign" replace state={{ from: location }} />;
}

function RequireAdmin({ children }) {
  const { currentUser } = useAuth();
  return currentUser?.role === "admin" ? children : <Navigate to="/" replace />;
}

function SignRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <div className="loading-screen">Loading…</div>;
  return isAuthenticated ? <Navigate to="/" replace /> : <SignIn />;
}

export default function AppInit() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/sign" element={<SignRoute />} />
        <Route element={<RequireAuth><MainLayout /></RequireAuth>}>
          <Route path="/" element={<Home />} />
          <Route path="/boards" element={<Boards />} />
          <Route path="/boards/:id" element={<BoardDetail />} />
          <Route path="/teams" element={<RequireAdmin><Teams /></RequireAdmin>} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
