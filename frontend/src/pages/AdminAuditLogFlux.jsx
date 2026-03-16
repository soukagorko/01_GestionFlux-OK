import React, { useEffect, useState } from "react";
import axios from "../api/axios";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const normalizeDateTime = (value) => {
  if (!value) return null;
  return value.length === 16 ? value + ":00" : value;
};


export default function AdminAuditLogFlux() {

  // AUDIT FLUX
  const [auditModal, setAuditModal] = useState(false);
  const [auditFluxId, setAuditFluxId] = useState(null);
  const [auditLogs, setAuditLogs] = useState([]);

  /* =======================
     STATES
     ======================= */
  const [fluxListAll, setFluxListAll] = useState([]);
  const [fluxList, setFluxList] = useState([]);
  const [vols, setVols] = useState([]);

  const [selectedIds, setSelectedIds] = useState([]); // 👈 BULK DELETE

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ===== FILTRES ===== */
  const [filters, setFilters] = useState({
    dateDebut: "",
    dateFin: "",
    zone: "",
    periode: "",
    codeVol: "",
    nomVol: "",
    username: ""
  });

  /* ===== MODAL EDIT ADMIN ===== */
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [adminEditForm, setAdminEditForm] = useState({
    dateFlux: "",
    codeVol: "",
    nomVol: "",
    zone: "",
    periode: "",
    nbrePaxSn: 0,
    nbrePaxAutre: 0
  });

  // OPEN AUDIT MODAL
  const openAuditModal = async (fluxId) => {
  const res = await axios.get(`/audit/flux/by-flux/${fluxId}`);
    setAuditLogs(res.data);
    setAuditFluxId(fluxId);
    setAuditModal(true);
  };


  /* =======================
     LOAD DATA ADMIN
     ======================= */
  useEffect(() => {
    axios.get("/flux/admin")
      .then(res => {
        setFluxListAll(res.data);
        setFluxList(res.data);
      })
      .catch(() => setError("Erreur chargement flux ADMIN"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    axios.get("/vols")
      .then(res => setVols(res.data))
      .catch(() => {});
  }, []);

  /* =======================
     SYNCHRO VOL
     ======================= */
  const handleCodeVolChange = (code) => {
    const vol = vols.find(v => v.codeVol === code);
    if (vol) {
      setAdminEditForm(f => ({
        ...f,
        codeVol: vol.codeVol,
        nomVol: vol.nomVol
      }));
    }
  };

  const handleNomVolChange = (nom) => {
    const vol = vols.find(v => v.nomVol === nom);
    if (vol) {
      setAdminEditForm(f => ({
        ...f,
        codeVol: vol.codeVol,
        nomVol: vol.nomVol
      }));
    }
  };

  /* =======================
     FILTRES
     ======================= */
  const searchFlux = async () => {
    const params = {};
    Object.keys(filters).forEach(k => {
      if (filters[k]) params[k] = filters[k];
    });

    const res = await axios.get("/flux/admin/search", { params });
    setFluxList(res.data);
    setSelectedIds([]);
  };

  const resetFilters = () => {
    setFilters({
      dateDebut: "",
      dateFin: "",
      zone: "",
      periode: "",
      codeVol: "",
      nomVol: "",
      username: ""
    });
    setFluxList(fluxListAll);
    setSelectedIds([]);
  };

  /* =======================
     SELECTION BULK
     ======================= */
  const toggleSelect = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === fluxList.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(fluxList.map(f => f.id));
    }
  };

  /* =======================
     BULK DELETE ADMIN
     ======================= */
  const bulkDelete = async () => {
    if (selectedIds.length === 0) {
      alert("Aucun flux sélectionné");
      return;
    }

    if (!window.confirm(`Supprimer ${selectedIds.length} flux ?`)) return;

    await axios.delete("/flux/admin/bulk-delete", {
      data: { ids: selectedIds }
    });

    const res = await axios.get("/flux/admin");
    setFluxListAll(res.data);
    setFluxList(res.data);
    setSelectedIds([]);
  };

  /* =======================
     EDIT ADMIN
     ======================= */
  const openEditModal = (flux) => {
    setEditingId(flux.id);
    setAdminEditForm({
      dateFlux: flux.dateFlux?.substring(0, 16),
      codeVol: flux.codeVol,
      nomVol: flux.nomVol,
      zone: flux.zone,
      periode: flux.periode,
      nbrePaxSn: flux.nbrePaxSn,
      nbrePaxAutre: flux.nbrePaxAutre
    });
    setShowEditModal(true);
  };

  // const submitEdit = async () => {
  //   const payload = {
  //     ...adminEditForm,
  //     dateFlux: normalizeDateTime(adminEditForm.dateFlux)
  //   };
  //   await axios.put(`/flux/admin/${editingId}`, payload);


  //   const res = await axios.get("/flux/admin");
  //   setFluxListAll(res.data);
  //   setFluxList(res.data);
  //   setShowEditModal(false);
  // };

  const submitEdit = async () => {
      if (!adminEditForm.dateFlux) {
        alert("La date du flux est obligatoire");
        return;
      }

      const payload = {
        ...adminEditForm,
        dateFlux: normalizeDateTime(adminEditForm.dateFlux)
      };

      await axios.put(`/flux/admin/${editingId}`, payload);

      const res = await axios.get("/flux/admin");
      setFluxListAll(res.data);
      setFluxList(res.data);
      setShowEditModal(false);
    };


  /* =======================
     EXPORTS
     ======================= */
  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(fluxList);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Flux ADMIN");

    saveAs(
      new Blob([XLSX.write(wb, { bookType: "xlsx", type: "array" })]),
      "flux_admin.xlsx"
    );
  };

  const exportPDF = () => {
    const doc = new jsPDF("landscape");
    autoTable(doc, {
      head: [["Date", "Code", "Vol", "Zone", "Période", "Pax SN", "Pax Autres", "Utilisateur"]],
      body: fluxList.map(f => [
        new Date(f.dateFlux).toLocaleString(),
        f.codeVol,
        f.nomVol,
        f.zone,
        f.periode,
        f.nbrePaxSn,
        f.nbrePaxAutre,
        f.user?.username
      ])
    });
    doc.save("flux_admin.pdf");
  };

  /* =======================
     UI
     ======================= */
  if (loading) return <div className="text-center mt-5">Chargement…</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="container-fluid py-4">
      <div className="col-lg-11 mx-auto">

        {/* ACTIONS */}
        <div className="d-flex justify-content-between mb-3">
          {/* <h5>Vue ADMIN – Tous les flux</h5> */}

          <div>
            <button
              className="btn btn-danger me-2"
              disabled={selectedIds.length === 0}
              onClick={bulkDelete}
            >
              🗑️ Supprimer sélection ({selectedIds.length})
            </button>

            <button className="btn btn-outline-success me-2" onClick={exportExcel}>
              Excel
            </button>
            <button className="btn btn-outline-danger" onClick={exportPDF}>
              PDF
            </button>
          </div>
        </div>

        {/* FILTRES */}
        <div className="card mb-3 shadow-sm">
          <div className="card-body row g-3">
            <input type="datetime-local" className="form-control col"
              value={filters.dateDebut}
              onChange={e => setFilters({ ...filters, dateDebut: e.target.value })} />
            <input type="datetime-local" className="form-control col"
              value={filters.dateFin}
              onChange={e => setFilters({ ...filters, dateFin: e.target.value })} />

            <input className="form-control col" placeholder="Username"
              value={filters.username}
              onChange={e => setFilters({ ...filters, username: e.target.value })} />

            <select className="form-select col"
              value={filters.codeVol}
              onChange={e => setFilters({ ...filters, codeVol: e.target.value })}>
              <option value="">Code vol</option>
              {vols.map(v => <option key={v.id} value={v.codeVol}>{v.codeVol}</option>)}
            </select>

            <select className="form-select col"
              value={filters.nomVol}
              onChange={e => setFilters({ ...filters, nomVol: e.target.value })}>
              <option value="">Nom vol</option>
              {vols.map(v => <option key={v.id} value={v.nomVol}>{v.nomVol}</option>)}
            </select>

            <button className="btn btn-primary col" onClick={searchFlux}>Rechercher</button>
            <button className="btn btn-secondary col" onClick={resetFilters}>Reset</button>
          </div>
        </div>

        {/* TABLE */}
        <table className="table table-bordered table-hover table-sm">
          <thead className="table-dark text-center">
            <tr>
              <th>
                <input
                  type="checkbox"
                  checked={selectedIds.length === fluxList.length && fluxList.length > 0}
                  onChange={toggleSelectAll}
                />
              </th>
              <th>Date</th>
              <th>Code</th>
              <th>Vol</th>
              <th>Zone</th>
              <th>Pax SN</th>
              <th>Pax Autres</th>
              <th>Période</th>
              <th>Utilisateur</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {fluxList.map(f => (
              <tr key={f.id} className="text-center">
                <td>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(f.id)}
                    onChange={() => toggleSelect(f.id)}
                  />
                </td>
                <td>{new Date(f.dateFlux).toLocaleString()}</td>
                <td>{f.codeVol}</td>
                <td>{f.nomVol}</td>
                <td>{f.zone}</td>
                <td>{f.nbrePaxSn}</td>
                <td>{f.nbrePaxAutre}</td>
                <td>{f.periode}</td>
                <td>{f.user?.username}</td>
                <td>
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => openEditModal(f)}
                  >
                    ✏️
                  </button>
                  <button
                    className="btn btn-info btn-sm"
                    onClick={() => openAuditModal(f.id)}
                  >
                    🧾
                  </button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL EDIT ADMIN (inchangé) */}
      {showEditModal && (
        <>
          <div className="modal fade show d-block" style={{ zIndex: 1055 }}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5>Modifier Flux (ADMIN)</h5>
                  <button className="btn-close" onClick={() => setShowEditModal(false)} />
                </div>

                <div className="modal-body">
                  <input type="datetime-local" className="form-control mb-2"
                    value={adminEditForm.dateFlux}
                    onChange={e => setAdminEditForm(f => ({ ...f, dateFlux: e.target.value }))} />

                  <select className="form-select mb-2"
                    value={adminEditForm.codeVol}
                    onChange={e => handleCodeVolChange(e.target.value)}>
                    <option value="">Code vol</option>
                    {vols.map(v => <option key={v.id} value={v.codeVol}>{v.codeVol}</option>)}
                  </select>

                  <select className="form-select mb-2"
                    value={adminEditForm.nomVol}
                    onChange={e => handleNomVolChange(e.target.value)}>
                    <option value="">Nom vol</option>
                    {vols.map(v => <option key={v.id} value={v.nomVol}>{v.nomVol}</option>)}
                  </select>

                  <input type="number" className="form-control mb-2"
                    value={adminEditForm.nbrePaxSn}
                    onChange={e => setAdminEditForm(f => ({ ...f, nbrePaxSn: e.target.value }))} />

                  <input type="number" className="form-control mb-2"
                    value={adminEditForm.nbrePaxAutre}
                    onChange={e => setAdminEditForm(f => ({ ...f, nbrePaxAutre: e.target.value }))} />

                  <select className="form-select mb-2"
                    value={adminEditForm.zone}
                    onChange={e => setAdminEditForm(f => ({ ...f, zone: e.target.value }))}>
                    <option value="">Zone</option>
                    <option value="ARRIVEE">ARRIVEE</option>
                    <option value="DEPART">DEPART</option>
                    <option value="TRANSIT">TRANSIT</option>
                  </select>

                  <select className="form-select mb-2"
                    value={adminEditForm.periode}
                    onChange={e => setAdminEditForm(f => ({ ...f, periode: e.target.value }))}>
                    <option value="">Période</option>
                    <option value="MATIN">MATIN</option>
                    <option value="APRES MIDI">APRES MIDI</option>
                  </select>
                </div>

                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={() => setShowEditModal(false)}>Annuler</button>
                  <button className="btn btn-success" onClick={submitEdit}>Enregistrer</button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show" style={{ zIndex: 1050 }} />
        </>
      )}

      {/* AUDIT MODAL */}
      {auditModal && (
      <>
        <div className="modal fade show d-block">
          <div className="modal-dialog modal-xl modal-dialog-centered">
            <div className="modal-content">

              <div className="modal-header">
                <h5>Audit du Flux ID : {auditFluxId}</h5>
                <button className="btn-close" onClick={() => setAuditModal(false)} />
              </div>

              <div className="modal-body">
                <table className="table table-bordered table-sm">
                  <thead className="table-light text-center">
                    <tr>
                      <th>Date</th>
                      <th>Utilisateur</th>
                      <th>Action</th>
                      <th>Champ</th>
                      <th>Ancienne valeur</th>
                      <th>Nouvelle valeur</th>
                    </tr>
                  </thead>
                  <tbody>
                    {auditLogs.map(a => (
                      <tr key={a.id} className="text-center">
                        <td>{new Date(a.actionDate).toLocaleString()}</td>
                        <td>{a.username}</td>
                        <td>
                          <span className={`badge ${
                            a.action === "CREATE" ? "bg-success" :
                            a.action === "UPDATE" ? "bg-warning text-dark" :
                            "bg-danger"
                          }`}>
                            {a.action}
                          </span>
                        </td>
                        <td>{a.fieldName || "-"}</td>
                        <td>{a.oldValue || "-"}</td>
                        <td>{a.newValue || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setAuditModal(false)}>
                  Fermer
                </button>
              </div>

            </div>
          </div>
        </div>
        <div className="modal-backdrop fade show" />
      </>
    )}
    {/* END AUDIT MODAL */}
    
    </div>
  );
}
