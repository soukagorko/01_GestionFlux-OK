import React, { useState, useEffect, useCallback, useContext } from "react";
import { Row, Col, Form, Button, Badge, Modal, Alert } from "react-bootstrap";
import DataTable from "../components/common/DataTable.jsx";
import Pagination from "../components/common/Pagination.jsx";
import ConfirmModal from "../components/common/ConfirmModal.jsx";
import { AuthContext } from "../contexts/AuthContext.jsx";
import axios from "../api/axios";

const AdminFlux = () => {
  const { user } = useContext(AuthContext);

  const [profile, setProfile] = useState(null);

  const [flux, setFlux] = useState([]);
  const [filteredFlux, setFilteredFlux] = useState([]);
  const [vols, setVols] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);

  // Filters
  const [searchVol, setSearchVol] = useState("");
  const [searchZone, setSearchZone] = useState("");
  const [searchPeriode, setSearchPeriode] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modal
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentFlux, setCurrentFlux] = useState(null);

  const [formData, setFormData] = useState({
    dateFlux: "",
    codeVol: "",
    zone: "",
    nbrePaxSn: 0,
    nbrePaxAutre: 0,
    periode: "",
    userId: null,
  });

  const [error, setError] = useState("");

  const zoneOptions = ["ARRIVEE", "DEPART", "TRANSIT"];
  const periodeOptions = ["MATIN", "APRES MIDI"];

  /* =========================
     Chargement initial
  ========================= */
  useEffect(() => {
    fetchData();
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await axios.get("/auth/me");
      setProfile(res.data);
    } catch (err) {
      console.error("Erreur profil", err);
    }
  };

  const connectedUser = profile || user;
  const roleVariant = (role) => {
    switch (role) {
      case "ADMIN":
        return "danger";
      case "FICHIER":
        return "warning";
      case "USER":
        return "primary";
      case "SP_CSA":
        return "success";
      default:
        return "secondary";
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [fluxRes, volsRes] = await Promise.all([
        // axios.get("/flux"),
        axios.get("/flux/admin"),
        axios.get("/vols"),
      ]);
      setFlux(fluxRes.data || []);
      setVols(volsRes.data || []);
    } catch (err) {
      console.error("Erreur chargement données", err);
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     Filtres
  ========================= */
  const applyFilters = useCallback(() => {
    let result = [...flux];

    if (searchVol) result = result.filter(f => f.codeVol === searchVol);
    if (searchZone) result = result.filter(f => f.zone === searchZone);
    if (searchPeriode) result = result.filter(f => f.periode === searchPeriode);

    setFilteredFlux(result);
    setCurrentPage(1);
  }, [flux, searchVol, searchZone, searchPeriode]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  /* =========================
     Pagination & Totaux
  ========================= */
  const paginatedData = filteredFlux.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalPages = Math.ceil(filteredFlux.length / pageSize);

  const totalPaxSn = filteredFlux.reduce((s, f) => s + (f.nbrePaxSn || 0), 0);
  const totalPaxAutre = filteredFlux.reduce((s, f) => s + (f.nbrePaxAutre || 0), 0);
  const totalPax = totalPaxSn + totalPaxAutre;

  /* =========================
     Sélection
  ========================= */

  const handleSelectAll = (checked) => {
    if (!checked) {
      setSelectedIds([]);
      return;
    }
    const selectable = paginatedData
      .filter(f => isFluxEditable(f.createdAt))
      .map(f => f.id);

    setSelectedIds(selectable);
  };

  const handleSelectRow = (id) => {
    const fluxItem = paginatedData.find(f => f.id === id);
    if (!isFluxEditable(fluxItem.createdAt)) {
      return;
    }
    setSelectedIds(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  /* =========================
       EXPORTS FRONTEND
    ========================= */
  const exportCSV = () => {
    // const headers = ["Date", "Code Vol", "Zone", "Période", "Pax SN", "Pax Autre"];
    const headers = ["DATE FLUX", "VOL", "ZONE", "PERIODE", "PAX SN", "PAX AUTRES"];
    const rows = filteredFlux.map(f => [
      new Date(f.dateFlux).toLocaleString("fr-FR"),
      f.vol?.codeVol || "",
      f.zone,
      f.periode,
      f.nbrePaxSn,
      f.nbrePaxAutre,
    ]);

    let csv = headers.join(";") + "\n";
    rows.forEach(r => (csv += r.join(";") + "\n"));

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "flux.csv");
  };

  const exportExcel = () => {
    const rows = filteredFlux.map(f => ({
      Date: new Date(f.dateFlux).toLocaleString("fr-FR"),
      "Code Vol": f.vol?.codeVol || "",
      Zone: f.zone,
      Période: f.periode,
      "Pax SN": f.nbrePaxSn,
      "Pax Autre": f.nbrePaxAutre,
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Flux");

    const buffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    saveAs(
      new Blob([buffer], {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }),
      "flux.xlsx"
    );
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Liste des Flux", 14, 15);

    autoTable(doc, {
      startY: 20,
      // head: [["Date", "Code Vol", "Zone", "Période", "Pax SN", "Pax Autre"]],
      head: [["DATE FLUX", "CODE VOL", "ZONE", "PERIODE", "PAX SN", "PAX AUTRES"]],

      body: filteredFlux.map(f => [
        new Date(f.dateFlux).toLocaleString("fr-FR"),
        f.vol?.codeVol || "",
        f.zone,
        f.periode,
        f.nbrePaxSn,
        f.nbrePaxAutre,
      ]),
    });

    doc.save("flux.pdf");
  };

  /* =========================
     Actions CRUD
  ========================= */
  const handleAdd = () => {
    setCurrentFlux(null);
    setFormData({
      dateFlux: new Date().toISOString().slice(0, 16),
      codeVol: "",
      zone: "",
      nbrePaxSn: 0,
      nbrePaxAutre: 0,
      periode: "",
      userId: profile?.id || user?.id,
    });
    setShowModal(true);
  };
  const handleEdit = (fluxItem) => {
    setCurrentFlux(fluxItem);

    setFormData({
      dateFlux: fluxItem.dateFlux?.slice(0, 16) || "",
      codeVol: fluxItem.vol?.codeVol || "",   // 🔥 IMPORTANT
      zone: fluxItem.zone,
      periode: fluxItem.periode,
      nbrePaxSn: fluxItem.nbrePaxSn,
      nbrePaxAutre: fluxItem.nbrePaxAutre,
    });

    setShowModal(true);
  };

  const handleDelete = (item) => {
    setCurrentFlux(item);
    setShowDeleteModal(true);
  };

  const handleDeleteMultiple = () => {
    setCurrentFlux(null);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {

      // Suppression simple
      if (currentFlux) {

        if (!isFluxEditable(currentFlux.createdAt)) {
          alert("Ce flux est verrouillé et ne peut plus être supprimé.");
          return;
        }

        await axios.delete(`/flux/${currentFlux.id}`);

        setFlux(prev => prev.filter(f => f.id !== currentFlux.id));

      } else {

        // Filtrer uniquement les flux encore modifiables
        const deletableIds = selectedIds.filter(id => {
          const fluxItem = flux.find(f => f.id === id);
          return fluxItem && isFluxEditable(fluxItem.createdAt);
        });
        if (deletableIds.length === 0) {
          alert("Aucun flux sélectionné ne peut être supprimé.");
          return;
        }
        await Promise.all(
          deletableIds.map(id => axios.delete(`/flux/${id}`))
        );
        setFlux(prev => prev.filter(f => !deletableIds.includes(f.id)));
        setSelectedIds([]);
      }

    } catch (err) {
      console.error(err);
    }

    setShowDeleteModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      ...formData,
      userId: profile?.id || user?.id,
    };

    try {
      if (currentFlux) {
        await axios.put(`/flux/${currentFlux.id}`, payload);
      } else {
        await axios.post("/flux", payload);
      }
      fetchData();
      setShowModal(false);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la sauvegarde");
    }
  };

  // On ajoute simplement une fonction
  const isFluxEditable = (createdAt) => {
    const created = new Date(createdAt);
    const now = new Date();
    const diffMinutes = (now - created) / (1000 * 60);
    return diffMinutes <= 30;
  };

  // const getRemainingMinutes = (createdAt) => {
  //   const created = new Date(createdAt);
  //   const now = new Date();
  //   const diffMinutes = (now - created) / (1000 * 60);
  //   const remaining = 30 - diffMinutes;
  //   return remaining > 0 ? Math.floor(remaining) : 0;
  // };

  const getRemainingMinutes = (createdAt) => {
    if (!createdAt) return 0;
    const created = new Date(createdAt);
    const now = new Date();
    const diffMs = now - created;
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const remaining = 60 - diffMinutes;
    return remaining > 0 ? remaining : 0;
  };

  //
  const [, setRefresh] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setRefresh(prev => prev + 1);
    }, 60000); // chaque minute
    return () => clearInterval(interval);
  }, []);

  const columns = [

    {
      key: "dateFlux",
      label: "DATE FLUX",
      className: "text-center",
      render: v => new Date(v).toLocaleString("fr-FR"),
    },

    {
      key: "codeVol",
      label: "CODE VOL",
      className: "text-center",
      render: (_, row) => row.codeVol || "-"
    },

    {
      key: "zone",
      label: "ZONE",
      className: "text-center",
      render: v => (
        <Badge bg={v === "ARRIVEE" ? "success" : v === "DEPART" ? "warning" : "info"}>
          {v}
        </Badge>
      ),
    },

    {
      key: "nbrePaxSn",
      label: "PAX SN",
      className: "text-center"
    },

    {
      key: "nbrePaxAutre",
      label: "PAX AUTRES",
      className: "text-center"
    },

    {
      key: "periode",
      label: "PERIODE",
      className: "text-center"
    },

    // {
    //   key: "actions",
    //   label: "ACTIONS",
    //   className: "text-center",
    //   render: (_, row) => {
    //     const remaining = getRemainingMinutes(row.createdAt);
    //     const editable = remaining > 0;
    //     if (!editable) {
    //       return (
    //         <span
    //           style={{ fontSize: "18px" }}
    //           title="Flux verrouillé : délai de modification dépassé"
    //         >
    //           🔒
    //         </span>
    //       );
    //     }
    //     return (
    //       <div className="d-flex align-items-center gap-2 justify-content-center">
    //         <button
    //           className="btn btn-sm btn-warning"
    //           onClick={() => handleEdit(row)}
    //           title="Modifier"
    //         >
    //           <i className="bi bi-pencil"></i>
    //         </button>

    //         <button
    //           className="btn btn-sm btn-danger"
    //           onClick={() => handleDelete(row)}
    //           title="Supprimer"
    //         >
    //           <i className="bi bi-trash"></i>
    //         </button>

    //         <small className="text-muted">
    //           ({remaining} min)
    //         </small>

    //       </div>
    //     );
    //   }
    // }

    {
      key: "actions",
      label: "ACTIONS",
      className: "text-center",
      render: (_, row) => {
        const remaining = getRemainingMinutes(row.createdAt);
        const editable = remaining > 0;

        if (!editable) {
          return (
            <div className="text-center">
              <span
                style={{ fontSize: "18px" }}
                title="Flux verrouillé : délai de modification dépassé"
              >
                🔒
              </span>
            </div>
          );
        }

        return (
          <div className="d-flex align-items-center gap-2 justify-content-center">

            <button
              className="btn btn-sm btn-warning"
              onClick={() => handleEdit(row)}
              title="Modifier"
            >
              <i className="bi bi-pencil"></i>
            </button>

            <button
              className="btn btn-sm btn-danger"
              onClick={() => handleDelete(row)}
              title="Supprimer"
            >
              <i className="bi bi-trash"></i>
            </button>

            <small className="text-muted">
              ({remaining} min)
            </small>

          </div>
        );
      }
    }

  ];

  /* =========================
     RENDER
  ========================= */
  return (
    <font face='time new roman'>
      <div className="data-table-container">
        {/* Header + Export */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div className="d-flex gap-2">
            <Button onClick={handleAdd}>Ajouter</Button>
            <Button variant="success" onClick={exportExcel}>Excel</Button>
            <Button variant="danger" onClick={exportPDF}>PDF</Button>
            <Button variant="secondary" onClick={exportCSV}>CSV</Button>
          </div>
        </div>

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="mb-0">
            <i className="bi bi-arrow-left-right me-2"></i>Gestion des Flux
          </h4>
          <Button variant="primary" onClick={handleAdd}>
            <i className="bi bi-plus-lg me-2"></i>Ajouter
          </Button>
        </div>

        {/* Filtres */}
        <div className="search-filters">
          <Form.Select value={searchVol} onChange={e => setSearchVol(e.target.value)}>
            <option value="">Tous les vols</option>
            {vols.map(v => <option key={v.id}>{v.codeVol}</option>)}
          </Form.Select>

          <Form.Select value={searchZone} onChange={e => setSearchZone(e.target.value)}>
            <option value="">Toutes les zones</option>
            {zoneOptions.map(z => <option key={z}>{z}</option>)}
          </Form.Select>

          <Form.Select value={searchPeriode} onChange={e => setSearchPeriode(e.target.value)}>
            <option value="">Toutes les périodes</option>
            {periodeOptions.map(p => <option key={p}>{p}</option>)}
          </Form.Select>

          <Badge bg="primary" className="result-badge">
            {filteredFlux.length} résultat(s)
          </Badge>
        </div>

        {/* Actions multiples */}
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
          onEdit={(row) => {
            if (isFluxEditable(row.dateFlux)) {
              handleEdit(row);
            }
          }}
          onDelete={(row) => {
            if (isFluxEditable(row.dateFlux)) {
              handleDelete(row);
            }
          }}
          disableEdit={(row) => !isFluxEditable(row.dateFlux)}
          disableDelete={(row) => !isFluxEditable(row.dateFlux)}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalItems={filteredFlux.length}
          onPageChange={setCurrentPage}
          onPageSizeChange={(s) => { setPageSize(s); setCurrentPage(1); }}
        />

        {/* Totaux */}
        <div className="summary-badges">
          <Badge bg="success">Total Pax SN : {totalPaxSn}</Badge>
          <Badge bg="warning" text="dark">Total Pax Autres : {totalPaxAutre}</Badge>
          <Badge bg="primary">Total Pax : {totalPax}</Badge>
        </div>


        {/* Add/Edit Modal */}
        <Modal show={showModal} onHide={() => setShowModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title className="text-center">
              {currentFlux ? "Modifier le flux" : "Ajouter un flux"}
            </Modal.Title>
          </Modal.Header>

          <Form onSubmit={handleSubmit}>
            <Modal.Body>
              {error && <Alert variant="danger">{error}</Alert>}

              <Form.Group className="mb-3">
                <Form.Label>Date / Heure *</Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={formData.dateFlux}
                  onChange={(e) =>
                    setFormData({ ...formData, dateFlux: e.target.value })
                  }
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Code Vol *</Form.Label>
                <Form.Select
                  value={formData.codeVol}
                  onChange={(e) =>
                    setFormData({ ...formData, codeVol: e.target.value })
                  }
                  required
                >
                  <option value="">Sélectionner</option>
                  {vols.map((v) => (
                    <option key={v.id} value={v.codeVol}>
                      {v.codeVol}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Zone *</Form.Label>
                    <Form.Select
                      value={formData.zone}
                      onChange={(e) =>
                        setFormData({ ...formData, zone: e.target.value })
                      }
                      required
                    >
                      <option value="">Sélectionner</option>
                      {zoneOptions.map((z) => (
                        <option key={z} value={z}>
                          {z}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Période *</Form.Label>
                    <Form.Select
                      value={formData.periode}
                      onChange={(e) =>
                        setFormData({ ...formData, periode: e.target.value })
                      }
                      required
                    >
                      <option value="">Sélectionner</option>
                      {periodeOptions.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Nombre Pax SN *</Form.Label>
                    <Form.Control
                      type="number"
                      min="0"
                      value={formData.nbrePaxSn}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          nbrePaxSn: parseInt(e.target.value, 10) || 0,
                        })
                      }
                      required
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Nombre Pax Autre *</Form.Label>
                    <Form.Control
                      type="number"
                      min="0"
                      value={formData.nbrePaxAutre}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          nbrePaxAutre: parseInt(e.target.value, 10) || 0,
                        })
                      }
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Utilisateur</Form.Label>

                <div className="d-flex align-items-center flex-wrap gap-2 p-2 bg-light rounded border">
                  <span>
                    👤 <strong>
                      {profile?.prenom || user?.prenom} {profile?.nom || user?.nom}
                    </strong>
                  </span>

                  {profile?.nomService && (
                    <span className="text-muted">
                      {profile.sigleService && (
                        <span className="ms-1">({profile.sigleService})</span>
                      )}
                    </span>
                  )}
                </div>
              </Form.Group>
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowModal(false)}>
                Annuler
              </Button>
              <Button variant="primary" type="submit">
                {currentFlux ? "Modifier" : "Ajouter"}
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>

        <ConfirmModal
          show={showDeleteModal}
          onHide={() => setShowDeleteModal(false)}
          onConfirm={confirmDelete}
          title="Confirmation de suppression"
          message={
            currentFlux
              ? "Supprimer ce flux ?"
              : `Supprimer ${selectedIds.length} flux ?`
          }
        />

        <ConfirmModal
          show={showDeleteModal}
          onHide={() => setShowDeleteModal(false)}
          onConfirm={confirmDelete}
          title="Confirmation"
          message={currentFlux ? "Supprimer ce flux ?" : `Supprimer ${selectedIds.length} flux ?`}
        />
      </div>
    </font>
  );
};

export default AdminFlux; 