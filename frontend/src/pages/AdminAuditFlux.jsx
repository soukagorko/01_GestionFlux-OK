import React, { useEffect, useState } from "react";
import axios from "../api/axios";
//
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function AdminAuditFlux() {

  const [audits, setAudits] = useState([]);
  const [filters, setFilters] = useState({
    action: "",
    username: "",
    fluxId: ""
  });

  useEffect(() => {
    axios.get("/audit/flux/all")
      .then(res => setAudits(res.data));
  }, []);

  const filtered = audits.filter(a =>
    (!filters.action || a.action === filters.action) &&
    (!filters.username || a.username.toLowerCase().includes(filters.username.toLowerCase())) &&
    (!filters.fluxId || String(a.fluxId) === filters.fluxId)
  );
  // EXPORT AUDIT (EXCEL)
  const exportAuditExcel = () => {
  const data = filtered.map(a => ({
        Date: new Date(a.actionDate).toLocaleString(),
        Utilisateur: a.username,
        Action: a.action,
        Flux_ID: a.fluxId,
        Champ: a.fieldName || "",
        Ancienne_Valeur: a.oldValue || "",
        Nouvelle_Valeur: a.newValue || ""
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Audit Flux");

    const buffer = XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array"
    });

    const blob = new Blob([buffer], {
        type: "application/octet-stream"
    });

    saveAs(blob, "audit_flux.xlsx");
    };
    // EXPORT AUDIT (PDF)
    const exportAuditPDF = () => {
    const doc = new jsPDF("l", "mm", "a4");

    doc.setFontSize(14);
    doc.text("Audit Global des Flux", 14, 15);

    const columns = [
        "Date",
        "Utilisateur",
        "Action",
        "Flux ID",
        "Champ",
        "Ancienne valeur",
        "Nouvelle valeur"
    ];

    const rows = filtered.map(a => ([
        new Date(a.actionDate).toLocaleString(),
        a.username,
        a.action,
        a.fluxId,
        a.fieldName || "-",
        a.oldValue || "-",
        a.newValue || "-"
    ]));

    autoTable(doc, {
        head: [columns],
        body: rows,
        startY: 25,
        theme: "grid",
        styles: { fontSize: 9 },
        headStyles: { fillColor: [52, 73, 94] }
    });

    doc.save("audit_flux.pdf");
    };
    //

  return (
    <div className="container-fluid py-4">
      <div className="col-lg-11 mx-auto">

        <h5 className="mb-3">Audit Global des Flux</h5>

        {/* ===== FILTRES ===== */}
        <div className="card mb-3">
          <div className="card-body row g-3">

            <select className="form-select col"
              value={filters.action}
              onChange={e => setFilters({ ...filters, action: e.target.value })}>
              <option value="">Action</option>
              <option value="CREATE">CREATE</option>
              <option value="UPDATE">UPDATE</option>
              <option value="DELETE">DELETE</option>
            </select>

            <input className="form-control col"
              placeholder="Utilisateur"
              value={filters.username}
              onChange={e => setFilters({ ...filters, username: e.target.value })} />

            <input className="form-control col"
              placeholder="Flux ID"
              value={filters.fluxId}
              onChange={e => setFilters({ ...filters, fluxId: e.target.value })} />
          </div>
        </div>
        {/* BOUTON PRINT */}
        <div className="d-flex justify-content-between mb-3">
            <h5>Audit Global des Flux</h5>

            <div className="d-flex gap-2">
                <button
                className="btn btn-outline-success"
                onClick={exportAuditExcel}
                >
                📊 Excel
                </button>

                <button
                className="btn btn-outline-danger"
                onClick={exportAuditPDF}
                >
                📄 PDF
                </button>
            </div>
            </div>


        {/* ===== TABLE ===== */}
        <table className="table table-bordered table-hover table-sm">
          <thead className="table-light text-center">
            <tr>
              <th>Date</th>
              <th>User</th>
              <th>Action</th>
              <th>Flux</th>
              <th>Champ</th>
              <th>Ancienne valeur</th>
              <th>Nouvelle valeur</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(a => (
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
                <td>{a.fluxId}</td>
                <td>{a.fieldName || "-"}</td>
                <td>{a.oldValue || "-"}</td>
                <td>{a.newValue || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
