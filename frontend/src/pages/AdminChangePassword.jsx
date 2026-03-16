import React, { useState } from "react";
import { Modal, Button, Alert } from "react-bootstrap";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function AdminChangePassword({ user, show, onClose }) {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setAlert(null);

    if (!password || !confirmPassword) {
      setAlert({ type: "warning", message: "Tous les champs sont obligatoires" });
      return;
    }

    if (password !== confirmPassword) {
      setAlert({ type: "danger", message: "Les mots de passe ne correspondent pas" });
      return;
    }

    try {
      setLoading(true);

      await axios.put(
        `/admin/users/${user.username}/password`,
        {
          newPassword: password,
          confirmPassword
        }
      );

      setAlert({
        type: "success",
        message: "Mot de passe modifié. Redirection vers la connexion..."
      });

      setTimeout(() => {
        sessionStorage.clear();
        navigate("/login");
      }, 1500);

    } catch (e) {
      setAlert({
        type: "danger",
        message:
          e.response?.data ||
          "Erreur lors du changement de mot de passe"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Admin – Changer mot de passe</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {alert && <Alert variant={alert.type}>{alert.message}</Alert>}

        <input
          className="form-control mb-2"
          value={user.username}
          readOnly
        />

        <input
          type="password"
          className="form-control mb-2"
          placeholder="Nouveau mot de passe"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <input
          type="password"
          className="form-control"
          placeholder="Confirmation"
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
        />
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Annuler
        </Button>
        <Button variant="danger" onClick={submit} disabled={loading}>
          {loading ? "Traitement..." : "Changer"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
