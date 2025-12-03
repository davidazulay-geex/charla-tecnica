import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import { Login } from "./Pages/Login";
import { Dashboard } from "./Pages/Dashboard";
import { useAuth } from "./hooks/useAuth";

function App() {
  const { user } = useAuth();

  return (
    <>
      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <Login />}
        />
        <Route
          path="/"
          element={user ? <Dashboard /> : <Navigate to="/login" replace />}
        />
      </Routes>
    </>
  );
}

export default App;
