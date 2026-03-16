import React, { useState, useEffect, useCallback } from "react";
import { Row, Col, Form, Button, Badge, Modal, Alert } from "react-bootstrap";
import DataTable from "../components/common/DataTable.jsx";
import Pagination from "../components/common/Pagination.jsx";
import ConfirmModal from "../components/common/ConfirmModal.jsx";
import axios from "../api/axios";

const Services = () => {
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentService, setCurrentService] = useState(null);
  const [formData, setFormData] = useState({
    nomService: "",
    sigleService: "",
    descService: "",
    contactService: "",
    adresseService: "",
    statutChefService: "",
    nomChefService: "",
    gradeChefService: "",
    fonctionChefService: "",
    nomServiceParent: "",
  });
  const [error, setError] = useState("");

  const statutOptions = ["NR", "Mr", "Mme", "Mlle"];

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/services");
      setServices(response.data || []);
    } catch (err) {
      console.error("Error fetching services:", err);
      setServices([
        { id: 1, nomService: "Service Immigration", sigleService: "SI", descService: "Gestion des entrées", contactService: "771234567", statutChefService: "Mr", nomChefService: "Diallo" },
        { id: 2, nomService: "Service Émigration", sigleService: "SE", descService: "Gestion des sorties", contactService: "776543210", statutChefService: "Mme", nomChefService: "Ndiaye" },
        { id: 3, nomService: "Service Transit", sigleService: "ST", descService: "Gestion transit", contactService: "779876543", statutChefService: "Mr", nomChefService: "Fall" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = useCallback(() => {
    let result = [...services];
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter((s) =>
        Object.values(s).some((val) =>
          String(val).toLowerCase().includes(term)
        )
      );
    }
    setFilteredServices(result);
    setCurrentPage(1);
  }, [services, searchTerm]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const columns = [
    { key: "id", label: "ID" },
    { key: "nomService", label: "Nom Service" },
    { key: "sigleService", label: "Sigle" },
    { key: "descService", label: "Description" },
    { key: "contactService", label: "Contact" },
    { key: "statutChefService", label: "Statut Chef" },
    { key: "nomChefService", label: "Chef Service" },
  ];

  const paginatedData = filteredServices.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalPages = Math.ceil(filteredServices.length / pageSize);

  const handleSelectAll = (checked) => {
    setSelectedIds(checked ? paginatedData.map((s) => s.id) : []);
  };

  const handleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleEdit = (service) => {
    setCurrentService(service);
    setFormData({
      nomService: service.nomService || "",
      sigleService: service.sigleService || "",
      descService: service.descService || "",
      contactService: service.contactService || "",
      adresseService: service.adresseService || "",
      statutChefService: service.statutChefService || "",
      nomChefService: service.nomChefService || "",
      gradeChefService: service.gradeChefService || "",
      fonctionChefService: service.fonctionChefService || "",
      nomServiceParent: service.nomServiceParent || "",
    });
    setShowModal(true);
  };

  const handleDelete = (service) => {
    setCurrentService(service);
    setShowDeleteModal(true);
  };

  const handleDeleteMultiple = () => {
    setCurrentService(null);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      if (currentService) {
        await axios.delete(`/services/${currentService.id}`);
        setServices((prev) => prev.filter((s) => s.id !== currentService.id));
      } else {
        await Promise.all(selectedIds.map((id) => axios.delete(`/services/${id}`)));
        setServices((prev) => prev.filter((s) => !selectedIds.includes(s.id)));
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
      if (currentService) {
        await axios.put(`/services/${currentService.id}`, formData);
      } else {
        await axios.post("/services", formData);
      }
      fetchServices();
      setShowModal(false);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la sauvegarde.");
    }
  };

  const handleAdd = () => {
    setCurrentService(null);
    setFormData({
      nomService: "",
      sigleService: "",
      descService: "",
      contactService: "",
      adresseService: "",
      statutChefService: "",
      nomChefService: "",
      gradeChefService: "",
      fonctionChefService: "",
      nomServiceParent: "",
    });
    setShowModal(true);
  };

  return (
    <div className="data-table-container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">
          <i className="bi bi-diagram-3 me-2"></i>Gestion des Services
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
          {filteredServices.length} résultat(s)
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
        totalItems={filteredServices.length}
        onPageChange={setCurrentPage}
        onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); }}
      />

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{currentService ? "Modifier le service" : "Ajouter un service"}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {error && <Alert variant="danger">{error}</Alert>}
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Nom du Service *</Form.Label>
                  <Form.Control type="text" value={formData.nomService} onChange={(e) => setFormData({ ...formData, nomService: e.target.value })} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Sigle *</Form.Label>
                  <Form.Control type="text" value={formData.sigleService} onChange={(e) => setFormData({ ...formData, sigleService: e.target.value })} required />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Contact</Form.Label>
                  <Form.Control type="text" value={formData.contactService} onChange={(e) => setFormData({ ...formData, contactService: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Adresse</Form.Label>
                  <Form.Control type="text" value={formData.adresseService} onChange={(e) => setFormData({ ...formData, adresseService: e.target.value })} />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={2} value={formData.descService} onChange={(e) => setFormData({ ...formData, descService: e.target.value })} />
            </Form.Group>
            <Row>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Statut Chef</Form.Label>
                  <Form.Select value={formData.statutChefService} onChange={(e) => setFormData({ ...formData, statutChefService: e.target.value })}>
                    <option value="">Sélectionner</option>
                    {statutOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Nom Chef</Form.Label>
                  <Form.Control type="text" value={formData.nomChefService} onChange={(e) => setFormData({ ...formData, nomChefService: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Grade Chef</Form.Label>
                  <Form.Control type="text" value={formData.gradeChefService} onChange={(e) => setFormData({ ...formData, gradeChefService: e.target.value })} />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Fonction Chef</Form.Label>
                  <Form.Control type="text" value={formData.fonctionChefService} onChange={(e) => setFormData({ ...formData, fonctionChefService: e.target.value })} />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Service Parent</Form.Label>
              <Form.Control type="text" value={formData.nomServiceParent} onChange={(e) => setFormData({ ...formData, nomServiceParent: e.target.value })} />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Annuler</Button>
            <Button variant="primary" type="submit">{currentService ? "Modifier" : "Ajouter"}</Button>
          </Modal.Footer>
        </Form>
      </Modal>

      <ConfirmModal
        show={showDeleteModal}
        onHide={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        title="Confirmation de suppression"
        message={currentService ? `Supprimer le service "${currentService.nomService}" ?` : `Supprimer ${selectedIds.length} service(s) ?`}
      />
    </div>
  );
};

export default Services;
