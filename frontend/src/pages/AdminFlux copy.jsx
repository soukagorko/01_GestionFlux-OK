import React, { useState, useEffect, useCallback, useContext, useMemo } from "react";
import { Row, Col, Form, Button, Badge, Modal, Alert } from "react-bootstrap";
import axios from "../api/axios";

import Pagination from "../components/common/Pagination.jsx";
import ConfirmModal from "../components/common/ConfirmModal.jsx";
import { AuthContext } from "../contexts/AuthContext.jsx";


/* ===== EXPORTS ===== */
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const AdminFlux = () => {
  //
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);

  /* =========================
     STATES
  ========================= */
  const [flux, setFlux] = useState([]);
  const [loading, setLoading] = useState(true);

  // CRUD
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentFlux, setCurrentFlux] = useState(null);
  const [volss, setVolss] = useState([]);

  const [formData, setFormData] = useState({
    dateFlux: "",
    codeVol: "",
    zone: "",
    nbrePaxSn: 0,
    nbrePaxAutre: 0,
    periode: ""
  });
  const [error, setError] = useState("");
    const zoneOptions = ["ARRIVEE", "DEPART", "TRANSIT"];
    const periodeOptions = ["MATIN", "APRES MIDI"];


  // Filters
  const [codeVol, setCodeVol] = useState("");
  const [compagnie, setCompagnie] = useState("");
  const [zone, setZone] = useState("");
  const [periode, setPeriode] = useState("");
  const [service, setService] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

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
  //

  const fetchFlux = async () => {
    try {
      const [fluxRes, volsRes] = await Promise.all([
        axios.get("/flux/admin"),
        axios.get("/vols")
      ]);

      setFlux(fluxRes.data || []);
      setVols(volsRes.data || []);

    } catch (err) {
      console.error("Erreur chargement flux", err);
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     UTILS
  ========================= */
  const uniqueValues = (key) =>
    [...new Set(flux.map(f => f[key]).filter(Boolean))];

  /* =========================
     FILTER OPTIONS
  ========================= */
  const vols = uniqueValues("codeVol");
  const compagnies = uniqueValues("nomCompagnie");
  const services = uniqueValues("nomService");

  /* =========================
     FILTERED DATA
  ========================= */
  const filteredFlux = useMemo(() => {
    return flux.filter(f =>
      (!codeVol || f.codeVol === codeVol) &&
      (!compagnie || f.nomCompagnie === compagnie) &&
      (!zone || f.zone === zone) &&
      (!periode || f.periode === periode) &&
      (!service || f.nomService === service)
    );
  }, [flux, codeVol, compagnie, zone, periode, service]);

  /* =========================
     PAGINATION
  ========================= */
  const totalPages = Math.ceil(filteredFlux.length / pageSize);

  const paginatedFlux = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredFlux.slice(start, start + pageSize);
  }, [filteredFlux, currentPage, pageSize]);

  /* =========================
     TOTALS
  ========================= */
  const totalPaxSn = filteredFlux.reduce((s, f) => s + f.nbrePaxSn, 0);
  const totalPaxAutre = filteredFlux.reduce((s, f) => s + f.nbrePaxAutre, 0);
  const totalPax = totalPaxSn + totalPaxAutre;

  /* =========================
     EXPORTS (FRONTEND ONLY)
  ========================= */
  const exportCSV = () => {
    const headers = [
      "Date Flux", "Vol", "Compagnie", "Zone",
      "Pax SN", "Pax Autres", "Période",
      "Utilisateur", "Service"
    ];

    const rows = filteredFlux.map(f => [
      new Date(f.dateFlux).toLocaleString("fr-FR"),
      f.codeVol,
      f.nomCompagnie,
      f.zone,
      f.nbrePaxSn,
      f.nbrePaxAutre,
      f.periode,
      `${f.prenomUtilisateur} ${f.nomUtilisateur}`,
      `${f.nomService} (${f.sigleService})`
    ]);

    let csv = headers.join(";") + "\n";
    rows.forEach(r => (csv += r.join(";") + "\n"));

    saveAs(
      new Blob([csv], { type: "text/csv;charset=utf-8;" }),
      "flux.csv"
    );
  };

  const exportExcel = () => {
    const rows = filteredFlux.map(f => ({
      "Date Flux": new Date(f.dateFlux).toLocaleString("fr-FR"),
      Vol: f.codeVol,
      Compagnie: f.nomCompagnie,
      Zone: f.zone,
      "Pax SN": f.nbrePaxSn,
      "Pax Autres": f.nbrePaxAutre,
      Période: f.periode,
      Utilisateur: `${f.prenomUtilisateur} ${f.nomUtilisateur}`,
      Service: `${f.nomService} (${f.sigleService})`
    }));

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Flux");

    const buffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });

    saveAs(
      new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      }),
      "flux.xlsx"
    );
  };

  const exportPDF = () => {
    const doc = new jsPDF("l", "mm", "a4");

    doc.text("Liste des Flux", 14, 15);

    autoTable(doc, {
      startY: 20,
      head: [[
        "Date Flux", "Vol", "Compagnie", "Zone",
        "Pax SN", "Pax Autres", "Période",
        "Utilisateur", "Service"
      ]],
      body: filteredFlux.map(f => [
        new Date(f.dateFlux).toLocaleString("fr-FR"),
        f.codeVol,
        f.nomCompagnie,
        f.zone,
        f.nbrePaxSn,
        f.nbrePaxAutre,
        f.periode,
        `${f.prenomUtilisateur} ${f.nomUtilisateur}`,
        `${f.nomService} (${f.sigleService})`
      ]),
      styles: { fontSize: 8 }
    });

    doc.save("flux.pdf");
  };

  // Fonction pour vérifier si le flux est modifiable
  const isFluxEditable = (createdAt) => {
    if (!createdAt) return false;
    const created = new Date(createdAt);
    const now = new Date();
    const diffMinutes = (now - created) / (1000 * 60);
    return diffMinutes <= 60;
  };

  // Fonction pour afficher le temps restant
  const getRemainingMinutes = (createdAt) => {
    if (!createdAt) return 0;
    const created = new Date(createdAt);
    const now = new Date();
    const diffMinutes = (now - created) / (1000 * 60);
    const remaining = 60 - diffMinutes;
    return remaining > 0 ? Math.floor(remaining) : 0;
  };

  // Actions CRUD
  const handleAdd = () => {
    setCurrentFlux(null);
    setFormData({
      dateFlux: new Date().toISOString().slice(0, 16),
      codeVol: "",
      zone: "",
      nbrePaxSn: 0,
      nbrePaxAutre: 0,
      periode: ""
    });
    setShowModal(true);
  };

  const handleEdit = (fluxItem) => {
    if (!isFluxEditable(fluxItem.createdAt)) return;
    setCurrentFlux(fluxItem);
    setFormData({
      dateFlux: fluxItem.dateFlux.slice(0, 16),
      codeVol: fluxItem.codeVol,
      zone: fluxItem.zone,
      periode: fluxItem.periode,
      nbrePaxSn: fluxItem.nbrePaxSn,
      nbrePaxAutre: fluxItem.nbrePaxAutre
    });
    setShowModal(true);
  };
  const handleDelete = (fluxItem) => {
    if (!isFluxEditable(fluxItem.createdAt)) return;
    setCurrentFlux(fluxItem);
    setShowDeleteModal(true);
  };

  // confirmDelete
  const confirmDelete = async () => {
    try {
      if (!isFluxEditable(currentFlux.createdAt)) {
        alert("Flux verrouillé");
        return;
      }
      await axios.delete(`/flux/${currentFlux.id}`);
      setFlux(prev => prev.filter(f => f.id !== currentFlux.id));
    } catch (err) {
      console.error(err);
    }
    setShowDeleteModal(false);
  };

  // handleSubmit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (currentFlux) {
        await axios.put(`/flux/${currentFlux.id}`, formData);
      } else {
        await axios.post("/flux", formData);
      }
      fetchFlux();
      setShowModal(false);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur sauvegarde");
    }
  };

  /* =========================
     RENDER
  ========================= */
  return (
    <font face='time new roman'>
      <div className="container-fluid">

        {/* HEADER */}
        {/* Ajouter bouton Ajouter dans le HEADER */}
        <div className="d-flex gap-2">
          <Button size="sm" onClick={handleAdd}>Ajouter</Button>
          <Button size="sm" variant="success" onClick={exportExcel}>Excel</Button>
          <Button size="sm" variant="danger" onClick={exportPDF}>PDF</Button>
          <Button size="sm" variant="secondary" onClick={exportCSV}>CSV</Button>
        </div>
        {/*  */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4>📊 Flux – Monitoring Passagers</h4>
          <div className="d-flex gap-2">
            <Button size="sm" variant="success" onClick={exportExcel}>Excel</Button>
            <Button size="sm" variant="danger" onClick={exportPDF}>PDF</Button>
            <Button size="sm" variant="secondary" onClick={exportCSV}>CSV</Button>
          </div>
        </div>

        {/* FILTERS */}
        <div className="row g-2 mb-3">
          <div className="col-md-2">
            <Form.Select value={codeVol} onChange={e => setCodeVol(e.target.value)}>
              <option value="">Tous les vols</option>
              {vols.map(v => <option key={v}>{v}</option>)}
            </Form.Select>
          </div>

          <div className="col-md-2">
            <Form.Select value={compagnie} onChange={e => setCompagnie(e.target.value)}>
              <option value="">Toutes les compagnies</option>
              {compagnies.map(c => <option key={c}>{c}</option>)}
            </Form.Select>
          </div>

          <div className="col-md-2">
            <Form.Select value={zone} onChange={e => setZone(e.target.value)}>
              <option value="">Toutes les zones</option>
              <option value="ARRIVEE">ARRIVÉE</option>
              <option value="DEPART">DÉPART</option>
              <option value="TRANSIT">TRANSIT</option>
            </Form.Select>
          </div>

          <div className="col-md-2">
            <Form.Select value={periode} onChange={e => setPeriode(e.target.value)}>
              <option value="">Toutes les périodes</option>
              <option value="MATIN">MATIN</option>
              <option value="APRES MIDI">APRES MIDI</option>
            </Form.Select>
          </div>

          <div className="col-md-2">
            <Form.Select value={service} onChange={e => setService(e.target.value)}>
              <option value="">Tous les services</option>
              {services.map(s => <option key={s}>{s}</option>)}
            </Form.Select>
          </div>

          {/* PAGE SIZE */}
          <div className="col-md-2">
            <Form.Select
              value={pageSize}
              onChange={e => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value={5}>5 / page</option>
              <option value={10}>10 / page</option>
              <option value={25}>25 / page</option>
              <option value={50}>50 / page</option>
            </Form.Select>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-responsive">
          <table className="table table-bordered table-sm table-hover text-center">
            <thead className="table-light">
              <tr>
                <th>DATE FLUX</th>
                <th>VOL</th>
                <th>ZONE</th>
                <th>PAX SN</th>
                <th>PAX AUTRES</th>
                <th>PERIODE</th>
                <th>ENREGISTRE PAR</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {!loading && paginatedFlux.map((f, i) => (
                <tr
                  key={i}
                  className={!isFluxEditable(f.createdAt) ? "table-secondary" : ""}
                  style={!isFluxEditable(f.createdAt) ? { opacity: 0.7 } : {}}
                >
                  <td>{new Date(f.dateFlux).toLocaleString("fr-FR")}</td>
                  <td>
                    <Badge bg="secondary">
                      <span className="text-warning">{f.codeVol}</span>
                    </Badge><br />
                    <small className="text-muted">{f.nomCompagnie}</small>
                  </td>
                  <td>
                    <Badge bg={
                      f.zone === "ARRIVEE" ? "success" :
                        f.zone === "DEPART" ? "warning" : "info"
                    }>
                      {f.zone}
                    </Badge>
                  </td>
                  <td>{f.nbrePaxSn}</td>
                  <td>{f.nbrePaxAutre}</td>
                  <td>
                    <Badge bg={f.periode === "MATIN" ? "primary" : "secondary"}>
                      {f.periode === "MATIN" ? "Matin" : "Après-midi"}
                    </Badge>
                  </td>

                  <td>
                    <Badge bg="infos">
                      <span className="text-warning">{f.prenomUtilisateur} {f.nomUtilisateur}</span>
                    </Badge><br />
                    <small className="text-muted">{f.sigleService}</small>
                  </td>
                  <td>
                    {
                      (() => {

                        const editable = isFluxEditable(f.createdAt);
                        const remaining = getRemainingMinutes(f.createdAt);

                        if (!editable) {
                          return (
                            <span title="Flux verrouillé (plus de 60 minutes)">
                              🔒
                            </span>
                          );
                        }
                        return (
                          <div className="d-flex gap-2 justify-content-center">
                            <button
                              className="btn btn-sm btn-warning"
                              onClick={() => handleEdit(f)}
                              title="Modifier"
                            >
                              <i className="bi bi-pencil"></i>
                            </button>

                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDelete(f)}
                              title="Supprimer"
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                            <small className="text-muted">
                              ({remaining} min)
                            </small>

                          </div>
                        );

                      })()
                    }
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="d-flex justify-content-between align-items-center mt-3">
          <div>
            Page {currentPage} / {totalPages}
          </div>
          <div className="d-flex gap-2">
            <Button
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
            >
              ◀
            </Button>
            <Button
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
            >
              ▶
            </Button>
          </div>
        </div>

        {/* TOTALS */}
        <div className="mt-3 d-flex gap-2">
          <Badge bg="success">Pax SN : {totalPaxSn}</Badge>
          <Badge bg="warning" text="dark">Pax Autres : {totalPaxAutre}</Badge>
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
        {/*  */}

      </div>
    </font>
  );
};

export default AdminFlux;