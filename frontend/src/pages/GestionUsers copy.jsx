import React, { useEffect, useState, useContext, useMemo, useCallback } from "react";
import axios from "../api/axios";
import { AuthContext } from "../contexts/AuthContext";
import { Modal, Button, Row, Col, Form, Badge, Alert } from "react-bootstrap";
import { FaEdit, FaTrash, FaKey } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

/* =========================
   UTIL : affichage erreurs
   ========================= */
function errorToMessage(e) {
  if (!e) return null;
  if (typeof e === "string") return e;
  if (e.response?.data) {
    if (typeof e.response.data === "string") return e.response.data;
    return e.response.data.message || JSON.stringify(e.response.data);
  }
  return "Erreur inconnue";
}

export default function Users() {
  const { user: authUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [services, setServices] = useState([]);

  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  // recherche
  const [searchTerm, setSearchTerm] = useState("");

  // édition
  const [showEdit, setShowEdit] = useState(false);
  const [editUser, setEditUser] = useState(null);

  // admin change password
  const [showPwd, setShowPwd] = useState(false);
  const [pwdUser, setPwdUser] = useState(null);
  const [pwdPayload, setPwdPayload] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const [pwdErr, setPwdErr] = useState(null);
  const [pwdSuccess, setPwdSuccess] = useState(null);

  /* =========================
     FETCH USERS / ROLES / SERVICES
     ========================= */
  useEffect(() => {
    Promise.all([
      axios.get("/users"),
      axios.get("/roles"),
      axios.get("/services"),
    ])
      .then(([usersRes, rolesRes, servicesRes]) => {
        setUsers(usersRes.data || []);
        setRoles(rolesRes.data || []);
        setServices(servicesRes.data || []);
      })
      .catch(e => setErr(e))
      .finally(() => setLoading(false));
  }, []);

  /* =========================
     SEARCH
     ========================= */
  const filteredUsers = useMemo(() => {
    const s = (searchTerm || "").toLowerCase().trim();
    if (!s) return users;
    return users.filter(u =>
      (u.prenom || "").toLowerCase().includes(s) ||
      (u.nom || "").toLowerCase().includes(s) ||
      (u.username || "").toLowerCase().includes(s) ||
      (u.role || "").toLowerCase().includes(s)
    );
  }, [users, searchTerm]);

  /* =========================
     EDIT USER
     ========================= */
  function openEdit(u) {
    setEditUser({
      ...u,
      serviceId: u.service?.id || u.serviceId || "",
    });
    setShowEdit(true);
  }

  function closeEdit() {
    setEditUser(null);
    setShowEdit(false);
  }

  async function saveEdit() {
    if (!editUser) return;

    try {
      const payload = {
        prenom: editUser.prenom,
        nom: editUser.nom,
        contact: editUser.contact,
        username: editUser.username,
        role: editUser.role,
        serviceId: editUser.serviceId,
        active: editUser.active,
      };

      await axios.put(`/users/${editUser.id}`, payload);
      closeEdit();
      refreshUsers();
    } catch (e) {
      setErr(e);
    }
  }

  async function refreshUsers() {
    const resp = await axios.get("/users");
    setUsers(resp.data || []);
  }

  /* =========================
     ADMIN CHANGE PASSWORD
     ========================= */
  function openPwd(u) {
    setPwdUser(u);
    setPwdPayload({ newPassword: "", confirmPassword: "" });
    setPwdErr(null);
    setPwdSuccess(null);
    setShowPwd(true);
  }

  function closePwd() {
    setPwdUser(null);
    setShowPwd(false);
  }

  async function savePassword() {
    setPwdErr(null);
    setPwdSuccess(null);

    const { newPassword, confirmPassword } = pwdPayload;

    if (!newPassword || !confirmPassword) {
      setPwdErr("Tous les champs sont obligatoires");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPwdErr("Les mots de passe ne correspondent pas");
      return;
    }

    try {
      await axios.put(
        `/auth/admin/users/${pwdUser.username}/password`,
        { newPassword, confirmPassword }
      );

      setPwdSuccess(
        "Mot de passe modifié avec succès. Redirection vers la connexion..."
      );

      setTimeout(() => {
        sessionStorage.clear();
        navigate("/login");
      }, 1500);

    } catch (e) {
      setPwdErr(errorToMessage(e));
    }
  }

  /* =========================
     DELETE USER
     ========================= */
  async function handleDelete(id) {
    if (!window.confirm("Supprimer cet utilisateur ?")) return;
    try {
      await axios.delete(`/users/${id}`);
      refreshUsers();
    } catch (e) {
      setErr(e);
    }
  }

  // ##########
  async function toggleStatus(u) {
  const action = u.active ? "désactiver" : "activer";

    if (!window.confirm(`Voulez-vous ${action} cet utilisateur ?`)) return;

    try {
      await axios.put(`/users/${u.id}/status`, {
        active: !u.active,
      });

      refreshUsers();
    } catch (e) {
      setErr(e);
    }
  }


  return (
    <div className="page-users">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Gestion des utilisateurs</h2>
        <input
          className="form-control"
          style={{ maxWidth: 280 }}
          placeholder="Recherche..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {err && (
        <div className="alert alert-danger">
          {errorToMessage(err)}
        </div>
      )}

      {loading ? (
        <div>Chargement...</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>#</th>
                <th>Prénom</th>
                <th>Nom</th>
                <th>Username</th>
                <th>Rôle</th>
                <th>Service</th>
                <th>Actif</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u, idx) => (
                <tr key={u.id}>
                  <td>{idx + 1}</td>
                  <td>{u.prenom}</td>
                  <td>{u.nom}</td>
                  <td>{u.username}</td>
                  <td>{u.role}</td>
                  <td>{u.service?.nomService || "-"}</td>
                  <td>{u.active ? "Oui" : "Non"}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary me-1"
                      onClick={() => openEdit(u)}
                    >
                      <FaEdit /> Éditer
                    </button>
                    <button
                      className="btn btn-sm btn-warning me-1"
                      onClick={() => openPwd(u)}
                    >
                      <FaKey /> Admin Change Password
                    </button>
                    {/* <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(u.id)}
                    >
                      <FaTrash /> Supprimer
                    </button> */}

                    {/* <button
                      className={`btn btn-sm ${u.active ? "btn-danger" : "btn-success"}`}
                      onClick={() => toggleStatus(u)}
                    >
                      {u.active ? "Désactiver" : "Activer"}
                    </button> */}

                    <button
                      disabled={authUser.username === u.username}
                      className={`btn btn-sm ${u.active ? "btn-danger" : "btn-success"}`}
                      onClick={() => toggleStatus(u)}
                    >
                      {u.active ? "Désactiver" : "Activer"}
                    </button>

                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center">
                    Aucun utilisateur
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* ================= EDIT MODAL ================= */}
      <Modal show={showEdit} onHide={closeEdit}>
        <Modal.Header closeButton>
          <Modal.Title>Modifier utilisateur</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {editUser && (
            <>
              <input className="form-control mb-2" placeholder="Prénom"
                value={editUser.prenom || ""}
                onChange={e => setEditUser({ ...editUser, prenom: e.target.value })}
              />
              <input className="form-control mb-2" placeholder="Nom"
                value={editUser.nom || ""}
                onChange={e => setEditUser({ ...editUser, nom: e.target.value })}
              />
              <input className="form-control mb-2" placeholder="Contact"
                value={editUser.contact || ""}
                onChange={e => setEditUser({ ...editUser, contact: e.target.value })}
              />
              <input className="form-control mb-2" placeholder="Username"
                value={editUser.username || ""}
                onChange={e => setEditUser({ ...editUser, username: e.target.value })}
              />

              {/* ROLE */}
              <select
                className="form-select mb-2"
                value={editUser.role || ""}
                onChange={e => setEditUser({ ...editUser, role: e.target.value })}
              >
                <option value="">-- Sélectionner un rôle --</option>
                {roles.map(r => (
                  <option key={r.id} value={r.nomRole}>
                    {r.nomRole}
                  </option>
                ))}
              </select>

              {/* SERVICE */}
              <select
                className="form-select mb-2"
                value={editUser.serviceId || ""}
                onChange={e =>
                  setEditUser({ ...editUser, serviceId: e.target.value })
                }
              >
                <option value="">-- Sélectionner un service --</option>
                {services.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.nomService}
                  </option>
                ))}
              </select>

              {/* ACTIVE */}
              <select
                className="form-select"
                value={editUser.active ? "true" : "false"}
                onChange={e =>
                  setEditUser({
                    ...editUser,
                    active: e.target.value === "true",
                  })
                }
              >
                <option value="true">Actif</option>
                <option value="false">Inactif</option>
              </select>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeEdit}>Annuler</Button>
          <Button variant="primary" onClick={saveEdit}>Sauvegarder</Button>
        </Modal.Footer>
      </Modal>

      {/* ================= CHANGE PASSWORD MODAL ================= */}
      <Modal show={showPwd} onHide={closePwd}>
        <Modal.Header closeButton>
          <Modal.Title>Admin – Changer mot de passe</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {pwdErr && <div className="alert alert-danger">{pwdErr}</div>}
          {pwdSuccess && <div className="alert alert-success">{pwdSuccess}</div>}

          {pwdUser && (
            <>
              <input className="form-control mb-2" value={pwdUser.username} readOnly />
              <input type="password" className="form-control mb-2"
                placeholder="Nouveau mot de passe"
                value={pwdPayload.newPassword}
                onChange={e => setPwdPayload({ ...pwdPayload, newPassword: e.target.value })}
              />
              <input type="password" className="form-control"
                placeholder="Confirmation"
                value={pwdPayload.confirmPassword}
                onChange={e => setPwdPayload({ ...pwdPayload, confirmPassword: e.target.value })}
              />
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closePwd}>Annuler</Button>
          <Button variant="danger" onClick={savePassword}>Changer</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
