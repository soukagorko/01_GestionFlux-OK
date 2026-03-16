import React, { useState, useEffect, useCallback } from "react";
import { Row, Col, Form, Button, Badge, Modal, Alert } from "react-bootstrap";
import DataTable from "../components/common/DataTable.jsx";
import Pagination from "../components/common/Pagination.jsx";
import ConfirmModal from "../components/common/ConfirmModal.jsx";
import axios from "../api/axios";

const Vols = () => {
  const [vols, setVols] = useState([]);
  const [filteredVols, setFilteredVols] = useState([]);
  const [compagnies, setCompagnies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentVol, setCurrentVol] = useState(null);
  const [formData, setFormData] = useState({
    codeVol: "",
    descVol: "",
    provenanceDestination: "",
    zone: "",
    compagnieId: "",
  });
  const [error, setError] = useState("");

  const [validated, setValidated] = useState(false); // ✅ ICI

  // ✅ CORRECTION : ajout TRANSIT
  const zoneOptions = ["ARRIVEE", "DEPART", "TRANSIT"];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [volsRes, compagniesRes] = await Promise.all([
        axios.get("/vols"),
        axios.get("/compagnies"),
      ]);

      setVols(volsRes.data || []);
      const sortedCompagnies = (compagniesRes.data || []).sort((a, b) =>
        a.nomCompagnie.localeCompare(b.nomCompagnie)
      );
      setCompagnies(sortedCompagnies);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = useCallback(() => {
    let result = [...vols];
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter((v) =>
        v.codeVol?.toLowerCase().includes(term) ||
        v.descVol?.toLowerCase().includes(term) ||
        v.provenanceDestination?.toLowerCase().includes(term) ||
        v.zone?.toLowerCase().includes(term) ||
        v.compagnie?.nomCompagnie?.toLowerCase().includes(term)
      );
    }
    setFilteredVols(result);
    setCurrentPage(1);
  }, [vols, searchTerm]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const paginatedData = filteredVols.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalPages = Math.ceil(filteredVols.length / pageSize);

  const handleEdit = (vol) => {
    setCurrentVol(vol);
    setFormData({
      codeVol: vol.codeVol,
      descVol: vol.descVol || "",
      provenanceDestination: vol.provenanceDestination || "",
      zone: vol.zone,
      compagnieId: vol.compagnie?.id || "",
    });
    setShowModal(true);
  };

  const handleAdd = () => {
    setCurrentVol(null);
    setFormData({
      codeVol: "",
      descVol: "",
      provenanceDestination: "",
      zone: "",
      compagnieId: "",
    });
    setShowModal(true);
  };

  // ✅ CORRECTION MAJEURE ICI
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setError("");

  //   if (!formData.codeVol || !formData.zone || !formData.compagnieId) {
  //     setError("Veuillez remplir les champs obligatoires.");
  //     return;
  //   }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidated(true);
    setError("");

    if (!formData.codeVol || !formData.zone || !formData.compagnieId) {
      setError("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    //
    if (isCodeVolDuplicate(formData.codeVol)) {
      setError("Ce code de vol existe déjà.");
      return;
    }


    // 🔑 TRANSFORMATION POUR BACKEND SPRING
    const dataToSend = {
      codeVol: formData.codeVol,
      descVol: formData.descVol,
      provenanceDestination: formData.provenanceDestination,
      zone: formData.zone,
      compagnie: {
        id: Number(formData.compagnieId), // ✅ CRUCIAL
      },
    };

    try {
      if (currentVol) {
        await axios.put(`/vols/${currentVol.id}`, dataToSend);
      } else {
        await axios.post("/vols", dataToSend);
      }
      fetchData();
      setShowModal(false);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Erreur lors de la sauvegarde.");
    }
  };

  // ##################################################
  const handleSelectAll = (checked) => {
  setSelectedIds(
    checked ? paginatedData.map((v) => v.id) : []
  );
};

const handleSelectRow = (id) => {
  setSelectedIds((prev) =>
    prev.includes(id)
      ? prev.filter((i) => i !== id)
      : [...prev, id]
  );
};

const handleDelete = (vol) => {
  setCurrentVol(vol);
  setShowDeleteModal(true);
};

//
const isCodeVolDuplicate = (code) => {
  return vols.some(
    (v) =>
      v.codeVol?.toLowerCase() === code.toLowerCase() &&
      (!currentVol || v.id !== currentVol.id)
  );
};

  // ##################################################

  return (
    <div className="data-table-container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">
          <i className="bi bi-airplane me-2"></i>Gestion des Vols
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
          {filteredVols.length} résultat(s)
        </Badge>
      </div>

      <DataTable
        columns={[
          { key: "codeVol", label: "Code Vol" },
          { key: "descVol", label: "Description" },
          // { key: "provenanceDestination", label: "Provenance/Destination" },
          {
            key: "provenanceDestination",
            label: "Provenance / Destination",
            render: (val) =>
              val ? (
                <Badge bg="secondary">
                  <i className="bi bi-geo-alt-fill me-1"></i>
                  {val}
                </Badge>
              ) : (
                "-"
              ),
          },

          {
            key: "zone",
            label: "Zone",
            render: (val) => (
              <Badge bg={val === "ARRIVEE" ? "success" : "warning"}>
                {val}
              </Badge>
            ),
          },
          {
            key: "compagnie",
            label: "Compagnie",
            render: (val) => val?.nomCompagnie || "-",
          },
        ]}
        data={paginatedData}
        loading={loading}
        selectedIds={selectedIds}          // ✅ OBLIGATOIRE
        onSelectAll={handleSelectAll}      // ✅ OBLIGATOIRE
        onSelectRow={handleSelectRow}      // ✅ OBLIGATOIRE
        onEdit={handleEdit}
        onDelete={handleDelete}
      />


      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalItems={filteredVols.length}
        onPageChange={setCurrentPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1);
        }}
      />

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {currentVol ? "Modifier le vol" : "Ajouter un vol"}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {error && <Alert variant="danger">{error}</Alert>}

            {/* Code Vol */}
            <Form.Group className="mb-3">
              <Form.Label>Code Vol <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                value={formData.codeVol}
                required
                isInvalid={
                  validated &&
                  (!formData.codeVol || isCodeVolDuplicate(formData.codeVol))
                }
                onChange={(e) =>
                  setFormData({ ...formData, codeVol: e.target.value })
                }
              />
              <Form.Control.Feedback type="invalid">
                { !formData.codeVol
                  ? "Le code du vol est obligatoire."
                  : "Ce code de vol existe déjà."
                }
              </Form.Control.Feedback>

            </Form.Group>


            {/* Description */}
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                value={formData.descVol}
                onChange={(e) =>
                  setFormData({ ...formData, descVol: e.target.value })
                }
              />
            </Form.Group>

            {/* ✅ Provenance / Destination */}
            <Form.Group className="mb-3">
              <Form.Label>Provenance / Destination</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ex : Dakar / Paris CDG"
                value={formData.provenanceDestination}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    provenanceDestination: e.target.value,
                  })
                }
              />
            </Form.Group>

            {/* Zone + Compagnie */}
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Zone *</Form.Label>
                  <Form.Select
                    value={formData.zone}
                    required
                    isInvalid={validated && !formData.zone}
                    onChange={(e) =>
                      setFormData({ ...formData, zone: e.target.value })
                    }
                  >
                    <option value="">Sélectionner</option>
                    {zoneOptions.map((z) => (
                      <option key={z} value={z}>{z}</option>
                    ))}
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    La zone est obligatoire.
                  </Form.Control.Feedback>

                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Compagnie *</Form.Label>
                  <Form.Select
                    value={formData.compagnieId}
                    required
                    isInvalid={validated && !formData.compagnieId}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        compagnieId: Number(e.target.value),
                      })
                    }
                  >
                    <option value="">Sélectionner</option>
                    {compagnies.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nomCompagnie}
                      </option>
                    ))}
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    La compagnie est obligatoire.
                  </Form.Control.Feedback>

                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Annuler
            </Button>
            <Button variant="primary" type="submit">
              {currentVol ? "Modifier" : "Ajouter"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default Vols;
