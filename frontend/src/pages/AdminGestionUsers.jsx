import React, { useState, useEffect, useCallback } from "react";
import { Form, Button, Badge, Modal, Alert, Row, Col } from "react-bootstrap";
import DataTable from "../components/common/DataTable.jsx";
import Pagination from "../components/common/Pagination.jsx";
import axios from "../api/axios";

const AdminGestionUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modal states
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [passwordData, setPasswordData] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/users");
      setUsers(response.data || []);
    } catch (err) {
      console.error("Error fetching users:", err);
      setUsers([
        { id: 1, username: "admin", prenom: "Admin", nom: "System", role: "ADMIN", actif: true, lastLogin: "2024-01-15T10:30:00" },
        { id: 2, username: "jdupont", prenom: "Jean", nom: "Dupont", role: "USER", actif: true, lastLogin: "2024-01-14T14:20:00" },
        { id: 3, username: "mmartin", prenom: "Marie", nom: "Martin", role: "USER", actif: false, lastLogin: "2024-01-10T09:00:00" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = useCallback(() => {
    let result = [...users];
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter((u) =>
        u.username?.toLowerCase().includes(term) ||
        u.prenom?.toLowerCase().includes(term) ||
        u.nom?.toLowerCase().includes(term)
      );
    }
    setFilteredUsers(result);
    setCurrentPage(1);
  }, [users, searchTerm]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const columns = [
    { key: "id", label: "ID" },
    { key: "username", label: "Username" },
    { key: "prenom", label: "Prénom" },
    { key: "nom", label: "Nom" },
    { key: "role", label: "Rôle" },
    {
      key: "actif",
      label: "Statut",
      render: (val) => <Badge bg={val ? "success" : "danger"}>{val ? "Actif" : "Inactif"}</Badge>,
    },
    {
      key: "lastLogin",
      label: "Dernière connexion",
      render: (val) => val ? new Date(val).toLocaleString("fr-FR") : "Jamais",
    },
  ];

  const paginatedData = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  const handleChangePassword = (user) => {
    setSelectedUser(user);
    setPasswordData({ newPassword: "", confirmPassword: "" });
    setError("");
    setSuccess("");
    setShowPasswordModal(true);
  };

  const handleToggleActive = async (user) => {
    try {
      await axios.put(`/users/${user.id}/toggle-active`);
      setUsers((prev) =>
        prev.map((u) => (u.id === user.id ? { ...u, actif: !u.actif } : u))
      );
    } catch (err) {
      console.error("Error toggling user status:", err);
    }
  };

  const submitPasswordChange = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }

    try {
      await axios.put(`/users/${selectedUser.id}/admin-reset-password`, {
        newPassword: passwordData.newPassword,
      });
      setSuccess("Mot de passe modifié avec succès !");
      setTimeout(() => setShowPasswordModal(false), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors du changement.");
    }
  };

  const customActions = (row) => (
    <>
      <Button
        variant="info"
        size="sm"
        className="me-1"
        onClick={() => handleChangePassword(row)}
        title="Changer mot de passe"
      >
        <i className="bi bi-key"></i>
      </Button>
      <Button
        variant={row.actif ? "warning" : "success"}
        size="sm"
        onClick={() => handleToggleActive(row)}
        title={row.actif ? "Désactiver" : "Activer"}
      >
        <i className={`bi ${row.actif ? "bi-person-x" : "bi-person-check"}`}></i>
      </Button>
    </>
  );

  return (
    <div className="data-table-container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">
          <i className="bi bi-person-gear me-2"></i>Gestion Admin des Utilisateurs
        </h4>
      </div>

      <div className="search-filters">
        <Form.Control
          type="text"
          placeholder="Rechercher un utilisateur..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ maxWidth: "300px" }}
        />
        <Badge bg="primary" className="result-badge">
          {filteredUsers.length} utilisateur(s)
        </Badge>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.label}</th>
              ))}
              <th style={{ width: "120px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length + 1} className="text-center py-4">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Chargement...</span>
                  </div>
                </td>
              </tr>
            ) : paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="text-center py-4 text-muted">
                  Aucun utilisateur trouvé
                </td>
              </tr>
            ) : (
              paginatedData.map((row) => (
                <tr key={row.id}>
                  {columns.map((col) => (
                    <td key={col.key}>
                      {col.render ? col.render(row[col.key], row) : row[col.key]}
                    </td>
                  ))}
                  <td>{customActions(row)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalItems={filteredUsers.length}
        onPageChange={setCurrentPage}
        onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); }}
      />

      {/* Password Change Modal */}
      <Modal show={showPasswordModal} onHide={() => setShowPasswordModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Changer le mot de passe</Modal.Title>
        </Modal.Header>
        <Form onSubmit={submitPasswordChange}>
          <Modal.Body>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            
            <Form.Group className="mb-3">
              <Form.Label>Utilisateur</Form.Label>
              <Form.Control
                type="text"
                value={selectedUser?.username || ""}
                readOnly
                disabled
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Nouveau mot de passe *</Form.Label>
              <Form.Control
                type="password"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                placeholder="Nouveau mot de passe"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Confirmer le mot de passe *</Form.Label>
              <Form.Control
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                placeholder="Confirmer le mot de passe"
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowPasswordModal(false)}>
              Annuler
            </Button>
            <Button variant="primary" type="submit">
              Modifier
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminGestionUsers;
