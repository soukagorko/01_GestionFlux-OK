import React, { useContext, useState } from "react";
import { Modal, Button, Alert } from "react-bootstrap";
import axios from "../api/axios";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function UserChangePassword() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [show, setShow] = useState(true);
  const [payload, setPayload] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,}$/;

  function close() {
    setShow(false);
    navigate("/dashboard");
  }

  async function submit() {
    setAlert(null);

    const { oldPassword, newPassword, confirmPassword } = payload;

    if (!oldPassword || !newPassword || !confirmPassword) {
      setAlert({ type: "danger", message: "Tous les champs sont obligatoires." });
      return;
    }

    if (newPassword !== confirmPassword) {
      setAlert({ type: "danger", message: "Les mots de passe ne correspondent pas." });
      return;
    }

    if (!passwordRegex.test(newPassword)) {
      setAlert({
        type: "danger",
        message:
          "Mot de passe faible : 8 caractères minimum avec majuscule, minuscule, chiffre et caractère spécial."
      });
      return;
    }

    setLoading(true);
    try {
      await axios.put("/auth/users/password", payload);

      setAlert({
        type: "success",
        message: "Mot de passe modifié avec succès. Déconnexion en cours..."
      });

      setTimeout(() => logout(), 1200);
    } catch (e) {
      const msg =
        typeof e.response?.data === "string"
          ? e.response.data
          : e.response?.data?.message ||
            e.response?.data?.error ||
            "Erreur lors du changement de mot de passe";

      setAlert({ type: "danger", message: msg });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal show={show} onHide={close} centered>
      <Modal.Header closeButton>
        <Modal.Title>Changer mon mot de passe</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {alert && (
          <Alert variant={alert.type} dismissible>
            {alert.message}
          </Alert>
        )}

        <input
          type="password"
          className="form-control mb-2"
          placeholder="Ancien mot de passe"
          value={payload.oldPassword}
          onChange={e => setPayload({ ...payload, oldPassword: e.target.value })}
        />

        <input
          type="password"
          className="form-control mb-2"
          placeholder="Nouveau mot de passe"
          value={payload.newPassword}
          onChange={e => setPayload({ ...payload, newPassword: e.target.value })}
        />

        <input
          type="password"
          className="form-control"
          placeholder="Confirmation"
          value={payload.confirmPassword}
          onChange={e => setPayload({ ...payload, confirmPassword: e.target.value })}
        />
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={close}>
          Annuler
        </Button>
        <Button variant="primary" onClick={submit} disabled={loading}>
          {loading ? "Traitement..." : "Changer"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
