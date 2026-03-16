import React, { useState, useEffect, useCallback } from "react";
import { Form, Button, Badge, Modal, Alert } from "react-bootstrap";
import DataTable from "../components/common/DataTable.jsx";
import Pagination from "../components/common/Pagination.jsx";
import ConfirmModal from "../components/common/ConfirmModal.jsx";
import axios from "../api/axios";

const Roles = () => {
  const [roles, setRoles] = useState([]);
  const [filteredRoles, setFilteredRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentRole, setCurrentRole] = useState(null);
  const [formData, setFormData] = useState({ nomRole: "", descRole: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/roles");
      setRoles(response.data || []);
    } catch (err) {
      console.error("Error fetching roles:", err);
      setRoles([
        { id: 1, nomRole: "ADMIN", descRole: "Administrateur système" },
        { id: 2, nomRole: "USER", descRole: "Utilisateur standard" },
        { id: 3, nomRole: "AUTRE", descRole: "Autre rôle" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = useCallback(() => {
    let result = [...roles];
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (r) =>
          r.nomRole?.toLowerCase().includes(term) ||
          r.descRole?.toLowerCase().includes(term)
      );
    }
    setFilteredRoles(result);
    setCurrentPage(1);
  }, [roles, searchTerm]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const columns = [
    { key: "id", label: "ID" },
    { key: "nomRole", label: "Nom du Rôle" },
    { key: "descRole", label: "Description" },
  ];

  const paginatedData = filteredRoles.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalPages = Math.ceil(filteredRoles.length / pageSize);

  const handleSelectAll = (checked) => {
    setSelectedIds(checked ? paginatedData.map((r) => r.id) : []);
  };

  const handleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleEdit = (role) => {
    setCurrentRole(role);
    setFormData({ nomRole: role.nomRole, descRole: role.descRole || "" });
    setShowModal(true);
  };

  const handleDelete = (role) => {
    setCurrentRole(role);
    setShowDeleteModal(true);
  };

  const handleDeleteMultiple = () => {
    setCurrentRole(null);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      if (currentRole) {
        await axios.delete(`/roles/${currentRole.id}`);
        setRoles((prev) => prev.filter((r) => r.id !== currentRole.id));
      } else {
        await Promise.all(selectedIds.map((id) => axios.delete(`/roles/${id}`)));
        setRoles((prev) => prev.filter((r) => !selectedIds.includes(r.id)));
        setSelectedIds([]);
      }
    } catch (err) {
      console.error("Error deleting:", err);
    }
    setShowDeleteModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (currentRole) {
        await axios.put(`/roles/${currentRole.id}`, formData);
      } else {
        await axios.post("/roles", formData);
      }
      fetchRoles();
      setShowModal(false);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la sauvegarde.");
    }
  };

  const handleAdd = () => {
    setCurrentRole(null);
    setFormData({ nomRole: "", descRole: "" });
    setShowModal(true);
  };

  return (
    <div className="data-table-container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">
          <i className="bi bi-shield-check me-2"></i>Gestion des Rôles
        </h4>
        <Button variant="primary" onClick={handleAdd}>
          <i className="bi bi-plus-lg me-2"></i>Ajouter
        </Button>
      </div>

      <div className="search-filters">
        <Form.Control
          type="text"
          placeholder="Recherche..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ maxWidth: "300px" }}
        />
        <Badge bg="primary" className="result-badge">
          {filteredRoles.length} résultat(s)
        </Badge>
      </div>

      {selectedIds.length > 0 && (
        <div className="multi-select-actions">
          <Badge bg="info">{selectedIds.length} sélectionné(s)</Badge>
          <Button variant="danger" size="sm" onClick={handleDeleteMultiple}>
            <i className="bi bi-trash me-1"></i>Supprimer la sélection
          </Button>
        </div>
      )}

      <DataTable
        columns={columns}
        data={paginatedData}
        loading={loading}
        selectedIds={selectedIds}
        onSelectAll={handleSelectAll}
        onSelectRow={handleSelectRow}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalItems={filteredRoles.length}
        onPageChange={setCurrentPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1);
        }}
      />

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{currentRole ? "Modifier le rôle" : "Ajouter un rôle"}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form.Group className="mb-3">
              <Form.Label>Nom du Rôle</Form.Label>
              <Form.Control
                type="text"
                value={formData.nomRole}
                onChange={(e) => setFormData({ ...formData, nomRole: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={formData.descRole}
                onChange={(e) => setFormData({ ...formData, descRole: e.target.value })}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Annuler</Button>
            <Button variant="primary" type="submit">{currentRole ? "Modifier" : "Ajouter"}</Button>
          </Modal.Footer>
        </Form>
      </Modal>

      <ConfirmModal
        show={showDeleteModal}
        onHide={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        title="Confirmation de suppression"
        message={currentRole ? `Supprimer le rôle "${currentRole.nomRole}" ?` : `Supprimer ${selectedIds.length} rôle(s) ?`}
      />
    </div>
  );
};

export default Roles;
