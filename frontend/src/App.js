import { Routes, Route, Navigate } from "react-router-dom";
import { useTokenExpiryCheck } from "./utils";
import AuthLayout from "./pages/Authlayout";
import Signupform from "./pages/Signupform";
import Loginform from "./pages/Loginform";
import Dashboard from "./pages/Dashboard";
import ViewItem from "./pages/ViewItem";
import ProtectedRoute from "./pages/Protectedroute";
import Publicroutes from "./pages/Publicroute";
import NotFound from "./pages/NotFound";
import { NotificationContainer } from "./components/ui/Elements/customToast";

function App() {
  useTokenExpiryCheck();
  return (
    <>
      <NotificationContainer />
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route
            path="/signup"
            element={
              <Publicroutes>
                <Signupform />
              </Publicroutes>
            }
          />
          <Route
            path="/login"
            element={
              <Publicroutes>
                <Loginform />
              </Publicroutes>
            }
          />
        </Route>
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/detailsPage/:id" element={<ViewItem />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
