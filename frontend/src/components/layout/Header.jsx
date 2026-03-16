import React, { useContext } from "react";
import { Dropdown } from "react-bootstrap";
import { AuthContext } from "../../contexts/AuthContext.jsx";

const Header = () => {
  const { user, logout } = useContext(AuthContext);

  const displayName = user
    ? `${user.prenom ?? ""} ${user.nom ?? ""}`.trim() || user.username
    : "Connecté";

  return (
    <header className="top-header">
      <button className="btn btn-link d-lg-none">
        <i className="bi bi-list fs-4"></i>
      </button>

      <div className="header-search position-relative">
        <i className="bi bi-search search-icon"></i>
        <input
          type="text"
          className="form-control"
          placeholder="Rechercher..."
        />
      </div>

      <div className="header-right">
        <Dropdown align="end">
          <Dropdown.Toggle
            variant="link"
            className="user-profile p-0 text-decoration-none d-flex align-items-center gap-2"
          >
            <img
              src="https://via.placeholder.com/40x40/4169e1/ffffff?text=U"
              alt="User"
              className="user-avatar"
            />

            <span className="d-none d-md-inline text-dark fw-semibold">
              {displayName}
              {user?.role && (
                <small className="d-block text-muted fw-normal">
                  {user.role}
                </small>
              )}
            </span>
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item href="/change-password">
              <i className="bi bi-key me-2"></i>
              Changer Mot de Passe
            </Dropdown.Item>
            <Dropdown.Divider />
            <Dropdown.Item onClick={logout} className="text-danger">
              <i className="bi bi-box-arrow-right me-2"></i>
              Se déconnecter
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>
    </header>
  );
};

export default Header;