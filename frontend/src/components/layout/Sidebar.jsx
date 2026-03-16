import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext.jsx";

import {
  LayoutDashboard,
  RefreshCcw,
  KeyRound,
  UserPlus,
  ShieldCheck,
  Network,
  Users,
  UserCircle,
  Plane,
  Building2,
  Briefcase,
  Globe,
  FileText,
  UserCog,
  ClipboardList,
  Activity,
  IdCard
} from "lucide-react";

const Sidebar = () => {
  const { user } = useContext(AuthContext);

  const menuItems = [
    { path: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/flux", icon: RefreshCcw, label: "Mes Flux" },
    { path: "/change-password", icon: KeyRound, label: "Changer Mot de Passe" },  
  ];

  const adminItems = [
    { path: "/register", icon: UserPlus, label: "Register", public: true },
    { path: "/mon-profile", icon: UserCircle, label: "Mon Profil" },
    { path: "/roles", icon: ShieldCheck, label: "Rôles" },
    { path: "/services", icon: Network, label: "Services" },
    { path: "/gestion-users", icon: Users, label: "Gestion Users" },
    { path: "/admin/gestion-users", icon: UserCog, label: "Admin Gestion Users" },
    { path: "/admin/audit", icon: ClipboardList, label: "Audit Utilisateurs" },
    { path: "/admin/change-password-user", icon: KeyRound, label: "Gestion Mot de Passe" },
    { path: "/audit/users-status", icon: Activity, label: "Audit Status Users" },
    // { path: "/mon-profile2", icon: UserCircle, label: "Mon Profil 2" },

    { path: "/compagnies", icon: Briefcase, label: "Compagnies" },
    { path: "/vols", icon: Plane, label: "Vols" },
    { path: "/vols-par-compagnie", icon: Building2, label: "Vols par Compagnie" },
    // { path: "/vols-par-compagnie2", icon: Building2, label: "Vols par Compagnie 2" },
    
    { path: "/flux/admin", icon: Globe, label: "Tous les Flux" },
    
    { path: "/flux/admin/audit/logs", icon: FileText, label: "Audit Logs Flux" },

    { path: "/personnels", icon: IdCard, label: "Personnels" },
  ];
  
  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <img 
          src="https://via.placeholder.com/40x40/4169e1/ffffff?text=FM" 
          alt="Logo" 
          className="sidebar-logo"
        />
        <span className="fw-bold text-primary">Flux Migratoire</span>
      </div>

      <div className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
            >
              <Icon size={18} className="me-2" />
              {item.label}
            </NavLink>
          );
        })}

        {user?.role === "ADMIN" && (
          <>
            <div className="px-3 py-2 mt-3 mb-2">
              <small className="text-muted fw-bold text-uppercase">
                Administration
              </small>
            </div>

            {adminItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`}
                >
                  <Icon size={18} className="me-2" />
                  {item.label}
                </NavLink>
              );
            })}
          </>
        )}
      </div>
    </nav>
  );
};

export default Sidebar;