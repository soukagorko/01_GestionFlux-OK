import React, { useState, useEffect, useCallback, useContext } from "react";
import { Row, Col, Form, Button, Badge, Modal, Alert } from "react-bootstrap";
import DataTable from "../components/common/DataTable.jsx";
import Pagination from "../components/common/Pagination.jsx";
import ConfirmModal from "../components/common/ConfirmModal.jsx";
import { AuthContext } from "../contexts/AuthContext.jsx";
import axios from "../api/axios";

const AllFlux = () => {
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
  }, []);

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
        axios.get("/flux/all"),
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
    setSelectedIds(checked ? paginatedData.map(f => f.id) : []);
  };

  const handleSelectRow = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  /* =========================
       EXPORTS FRONTEND
    ========================= */
    const exportCSV = () => {
      const headers = ["Date", "Code Vol", "Zone", "Période", "Pax SN", "Pax Autre"];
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
        head: [["Date", "Code Vol", "Zone", "Période", "Pax SN", "Pax Autre"]],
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
      if (currentFlux) {
        await axios.delete(`/flux/${currentFlux.id}`);
        setFlux(prev => prev.filter(f => f.id !== currentFlux.id));
      } else {
        await Promise.all(selectedIds.map(id => axios.delete(`/flux/${id}`)));
        setFlux(prev => prev.filter(f => !selectedIds.includes(f.id)));
        setSelectedIds([]);
      }
    } catch (err) {
      console.error(err);
    }
    setShowDeleteModal(false);
  };

  const columns = [
    { key: "id", label: "ID" },
    {
      key: "dateFlux",
      label: "Date",
      render: v => new Date(v).toLocaleString("fr-FR"),
    },

    {
      key: "codeVol",
      label: "Code Vol",
      render: (_, row) => row.vol?.codeVol || "-"
    },
    {
      key: "zone",
      label: "Zone",
      render: v => (
        <Badge bg={v === "ARRIVEE" ? "success" : v === "DEPART" ? "warning" : "info"}>
          {v}
        </Badge>
      ),
    },
    { key: "nbrePaxSn", label: "Pax SN" },
    { key: "nbrePaxAutre", label: "Pax Autre" },
    { key: "periode", label: "Période" },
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
        {/* <Button variant="primary" onClick={handleAdd}>
          <i className="bi bi-plus-lg me-2"></i>Ajouter
        </Button> */}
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

      {/* Table */}
      <DataTable
        columns={columns}
        data={paginatedData}
        loading={loading}
        selectedIds={selectedIds}
        onSelectAll={handleSelectAll}
        onSelectRow={handleSelectRow}
        // onEdit={handleEdit}
        onDelete={handleDelete}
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

export default AllFlux; 