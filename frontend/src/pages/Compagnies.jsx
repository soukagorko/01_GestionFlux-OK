import React, { useState, useEffect, useCallback } from "react";
import { Form, Button, Badge, Modal, Alert } from "react-bootstrap";
import DataTable from "../components/common/DataTable.jsx";
import Pagination from "../components/common/Pagination.jsx";
import ConfirmModal from "../components/common/ConfirmModal.jsx";
import axios from "../api/axios";

const Compagnies = () => {
  const [compagnies, setCompagnies] = useState([]);
  const [filteredCompagnies, setFilteredCompagnies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentCompagnie, setCurrentCompagnie] = useState(null);
  const [formData, setFormData] = useState({
    nomCompagnie: "",
    sigleCompagnie: "",
    descCompagnie: "",
    nationaliteCompagnie: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCompagnies();
  }, []);

  const fetchCompagnies = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/compagnies");
      setCompagnies(response.data || []);
    } catch (err) {
      console.error("Error fetching compagnies:", err);
      setCompagnies([
        { id: 1, nomCompagnie: "Air Sénégal", sigleCompagnie: "AS", descCompagnie: "Compagnie nationale", nationaliteCompagnie: "Sénégalaise" },
        { id: 2, nomCompagnie: "Air France", sigleCompagnie: "AF", descCompagnie: "Compagnie française", nationaliteCompagnie: "Française" },
        { id: 3, nomCompagnie: "Ethiopian Airlines", sigleCompagnie: "ET", descCompagnie: "Compagnie éthiopienne", nationaliteCompagnie: "Éthiopienne" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = useCallback(() => {
    let result = [...compagnies];
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter((c) =>
        Object.values(c).some((val) => String(val).toLowerCase().includes(term))
      );
    }
    setFilteredCompagnies(result);
    setCurrentPage(1);
  }, [compagnies, searchTerm]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const columns = [
    { key: "id", label: "ID" },
    { key: "nomCompagnie", label: "Nom Compagnie" },
    { key: "sigleCompagnie", label: "Sigle" },
    { key: "descCompagnie", label: "Description" },
    { key: "nationaliteCompagnie", label: "Nationalité" },
  ];

  const paginatedData = filteredCompagnies.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalPages = Math.ceil(filteredCompagnies.length / pageSize);

  const handleSelectAll = (checked) => {
    setSelectedIds(checked ? paginatedData.map((c) => c.id) : []);
  };

  const handleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleEdit = (compagnie) => {
    setCurrentCompagnie(compagnie);
    setFormData({
      nomCompagnie: compagnie.nomCompagnie,
      sigleCompagnie: compagnie.sigleCompagnie,
      descCompagnie: compagnie.descCompagnie || "",
      nationaliteCompagnie: compagnie.nationaliteCompagnie || "",
    });
    setShowModal(true);
  };

  const handleDelete = (compagnie) => {
    setCurrentCompagnie(compagnie);
    setShowDeleteModal(true);
  };

  const handleDeleteMultiple = () => {
    setCurrentCompagnie(null);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      if (currentCompagnie) {
        await axios.delete(`/compagnies/${currentCompagnie.id}`);
        setCompagnies((prev) => prev.filter((c) => c.id !== currentCompagnie.id));
      } else {
        await Promise.all(selectedIds.map((id) => axios.delete(`/compagnies/${id}`)));
        setCompagnies((prev) => prev.filter((c) => !selectedIds.includes(c.id)));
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
      if (currentCompagnie) {
        await axios.put(`/compagnies/${currentCompagnie.id}`, formData);
      } else {
        await axios.post("/compagnies", formData);
      }
      fetchCompagnies();
      setShowModal(false);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la sauvegarde.");
    }
  };

  const handleAdd = () => {
    setCurrentCompagnie(null);
    setFormData({ nomCompagnie: "", sigleCompagnie: "", descCompagnie: "", nationaliteCompagnie: "" });
    setShowModal(true);
  };

  return (
    <div className="data-table-container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">
          <i className="bi bi-briefcase me-2"></i>Gestion des Compagnies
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
          {filteredCompagnies.length} résultat(s)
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
        totalItems={filteredCompagnies.length}
        onPageChange={setCurrentPage}
        onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); }}
      />

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{currentCompagnie ? "Modifier la compagnie" : "Ajouter une compagnie"}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form.Group className="mb-3">
              <Form.Label>Nom de la Compagnie *</Form.Label>
              <Form.Control type="text" value={formData.nomCompagnie} onChange={(e) => setFormData({ ...formData, nomCompagnie: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Sigle *</Form.Label>
              <Form.Control type="text" value={formData.sigleCompagnie} onChange={(e) => setFormData({ ...formData, sigleCompagnie: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={2} value={formData.descCompagnie} onChange={(e) => setFormData({ ...formData, descCompagnie: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Nationalité</Form.Label>
              <Form.Control type="text" value={formData.nationaliteCompagnie} onChange={(e) => setFormData({ ...formData, nationaliteCompagnie: e.target.value })} />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Annuler</Button>
            <Button variant="primary" type="submit">{currentCompagnie ? "Modifier" : "Ajouter"}</Button>
          </Modal.Footer>
        </Form>
      </Modal>

      <ConfirmModal
        show={showDeleteModal}
        onHide={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        title="Confirmation de suppression"
        message={currentCompagnie ? `Supprimer la compagnie "${currentCompagnie.nomCompagnie}" ?` : `Supprimer ${selectedIds.length} compagnie(s) ?`}
      />
    </div>
  );
};

export default Compagnies;
