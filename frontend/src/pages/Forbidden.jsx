import React from "react";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Forbidden = () => {
  const navigate = useNavigate();

  return (
    <div className="login-page">
      <div className="login-card text-center">
        <i className="bi bi-shield-exclamation fs-1 text-danger"></i>
        <h2 className="mt-3 text-danger">Accès Interdit</h2>
        <p className="text-muted mb-4">
          Vous n'avez pas les permissions nécessaires pour accéder à cette page.
        </p>
        <Button variant="primary" onClick={() => navigate("/dashboard")}>
          <i className="bi bi-house me-2"></i>
          Retour au Dashboard
        </Button>
      </div>
    </div>
  );
};

export default Forbidden;
