import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "react-oidc-context";

import Home from "./routes/Home";
import Callback from "./routes/Callback";
import Protected from "./routes/Protected";

export default function App() {
  const auth = useAuth();

  if (auth.isLoading) {
    return (
      <div className="container">
        <p>Loading…</p>
      </div>
    );
  }

  return (
    <div className="container">
      {auth.error && (
        <div className="error-banner" role="alert">
          Authentication error: {auth.error.message}
        </div>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/callback" element={<Callback />} />
        <Route
          path="/protected"
          element={
            auth.isAuthenticated ? <Protected /> : <Navigate to="/" replace />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
