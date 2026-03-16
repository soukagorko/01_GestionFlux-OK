import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./contexts/AuthContext.jsx";
import Layout from "./components/layout/Layout.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Roles from "./pages/Roles.jsx";
import Services from "./pages/Services.jsx";
import Compagnies from "./pages/Compagnies.jsx";
import Vols from "./pages/Vols.jsx";
import VolParCompagnie from "./pages/VolParCompagnie.jsx";
import UserChangePassword from "./pages/UserChangePassword.jsx";
import AdminGestionUsers from "./pages/AdminGestionUsers.jsx";
import GestionUsers from "./pages/GestionUsers.jsx";
import AdminAuditUser from "./pages/AdminAuditUser.jsx";
import Forbidden from "./pages/Forbidden.jsx";
import AdminFlux from "./pages/AdminFlux.jsx";
import UserFlux from "./pages/UserFlux.jsx";
import AdminChangePassword from "./pages/AdminChangePassword.jsx";
import Profile from "./pages/Profile.jsx";
import PersonnelDetail from "./pages/PersonnelDetail.jsx";
import Personnels from "./pages/Personnels.jsx";
import AuditUsersStatus from "./pages/AuditUsersStatus.jsx";
import AdminAuditLogFlux from "./pages/AdminAuditLogFlux.jsx";
import MonProfile from "./pages/MonProfile.jsx";


const PrivateRoute = ({ children }) => {
  const { user } = React.useContext(AuthContext);
  return user ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { user } = React.useContext(AuthContext);
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "ADMIN") return <Navigate to="/forbidden" replace />;
  return children;
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forbidden" element={<Forbidden />} />
          
          <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="/personnels" element={<Personnels />} />
            <Route path="/personnels/:id" element={<PersonnelDetail />} />
            <Route path="/mon-profile" element={<Profile />} />
            {/* <Route path="/mon-profile2" element={<MonProfile />} /> */}
            <Route path="compagnies" element={<Compagnies />} />
            <Route path="vols" element={<Vols />} />
            <Route path="vols-par-compagnie" element={<VolParCompagnie />} />
            {/* <Route path="vols-par-compagnie2" element={<VolParCompagnie2 />} /> */}
            <Route path="flux" element={<UserFlux />} />
            <Route path="change-password" element={<UserChangePassword />} />

            
            <Route path="roles" element={<AdminRoute><Roles /></AdminRoute>} />
            <Route path="services" element={<AdminRoute><Services /></AdminRoute>} />

            <Route path="flux/admin" element={<AdminRoute><AdminFlux /></AdminRoute>} />
            <Route path="flux/admin/audit/logs" element={<AdminRoute><AdminAuditLogFlux /></AdminRoute>} />
            <Route path="audit/users-status" element={<AuditUsersStatus />} />

            {/* <Route path="admin/gestion-compte" element={<AdminRoute><AdminGestionCompte /></AdminRoute>} /> */}
            <Route path="gestion-users" element={<AdminRoute><GestionUsers /></AdminRoute>} />
            <Route path="admin/gestion-users" element={<AdminRoute><AdminGestionUsers /></AdminRoute>} />
            <Route path="admin/change-password-user" element={<AdminRoute><AdminChangePassword /></AdminRoute>} />
            <Route path="admin/audit" element={<AdminRoute><AdminAuditUser /></AdminRoute>} />
            <Route path="/audit/users-status" element={<AuditUsersStatus />} />
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
