import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import { FaSave, FaEdit, FaTrash, FaEye } from "react-icons/fa";

export default function Personnels() {

  /* ================= STATES ================= */
  const [personnels, setPersonnels] = useState([]);
  const [services, setServices] = useState([]);
  const [directions, setDirections] = useState([]);

  const [search, setSearch] = useState("");
  const [filterService, setFilterService] = useState("");
  const [filterDirection, setFilterDirection] = useState("");

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);

  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState(null);

  const [selectedIds, setSelectedIds] = useState([]);
  const [photoPreview, setPhotoPreview] = useState(null);

  const [form, setForm] = useState({
    matriculePersonnel: "",
    prenomPersonnel: "",
    nomPersonnel: "",
    adressePersonnel: "",
    contactPersonnel: "",
    emailPersonnel: "",
    service_id: "",
    serviceParent: "",
    sigleServiceParent: "",
    direction_id: "",
    dateArrivee: "",
    active: true,
    photoPersonnel: null
  });

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      const [p, s, d] = await Promise.all([
        axios.get("/personnels"),
        axios.get("/services"),
        axios.get("/directions")
      ]);
      setPersonnels(p.data);
      setServices(s.data);
      setDirections(d.data);
    } catch {
      alert("Erreur lors du chargement des données");
    }
  };

  /* ================= FORM ================= */
  const handleChange = e => {
    const { name, value, files, type, checked } = e.target;

    if (files && files[0]) {
      setForm({ ...form, [name]: files[0] });
      setPhotoPreview(URL.createObjectURL(files[0]));
    } else {
      setForm({
        ...form,
        [name]: type === "checkbox" ? checked : value
      });
    }
  };

  const resetForm = () => {
    setForm({
      matriculePersonnel: "",
      prenomPersonnel: "",
      nomPersonnel: "",
      adressePersonnel: "",
      contactPersonnel: "",
      emailPersonnel: "",
      service_id: "",
      serviceParent: "",
      sigleServiceParent: "",
      direction_id: "",
      dateArrivee: "",
      active: true,
      photoPersonnel: null
    });
    setEditingId(null);
    setPhotoPreview(null);
  };

  const handleSubmit = async e => {
    e.preventDefault();

    const fd = new FormData();
    Object.keys(form).forEach(k => {
      if (form[k] !== "" && form[k] !== null) {
        fd.append(k, form[k]);
      }
    });

    try {
      if (editingId) {
        await axios.put(`/personnels/${editingId}`, fd);
        setMessage({ type: "success", text: "Personnel modifié avec succès" });
      } else {
        await axios.post("/personnels", fd);
        setMessage({ type: "success", text: "Personnel ajouté avec succès" });
      }
      resetForm();
      loadAll();
    } catch {
      setMessage({ type: "danger", text: "Erreur lors de l'opération" });
    }
  };

  const handleEdit = p => {
    setEditingId(p.id);
    setForm({
      matriculePersonnel: p.matriculePersonnel,
      prenomPersonnel: p.prenomPersonnel,
      nomPersonnel: p.nomPersonnel,
      adressePersonnel: p.adressePersonnel || "",
      contactPersonnel: p.contactPersonnel || "",
      emailPersonnel: p.emailPersonnel || "",
      service_id: p.service?.id || "",
      serviceParent: p.serviceParent || "",
      sigleServiceParent: p.sigleServiceParent || "",
      direction_id: p.direction?.id || "",
      dateArrivee: p.dateArrivee ? p.dateArrivee.substring(0, 7) : "",
      active: p.active,
      photoPersonnel: null
    });
    setPhotoPreview(
      p.photoPersonnel
        ? `http://localhost:8085/uploads/${p.photoPersonnel}`
        : null
    );
  };

  const handleDelete = async id => {
    if (!window.confirm("Supprimer ce personnel ?")) return;
    await axios.delete(`/personnels/${id}`);
    loadAll();
  };

  /* ================= FILTER + SEARCH ================= */
  const filtered = useMemo(() => {
    return personnels.filter(p => {
      const text =
        `${p.matriculePersonnel} ${p.prenomPersonnel} ${p.nomPersonnel} ${p.emailPersonnel || ""}`
          .toLowerCase();

      return (
        text.includes(search.toLowerCase()) &&
        (!filterService || p.service?.nomService === filterService) &&
        (!filterDirection || p.direction?.nomDirection === filterDirection)
      );
    });
  }, [personnels, search, filterService, filterDirection]);

  /* ================= PAGINATION ================= */
  const totalPages = Math.ceil(filtered.length / size) || 1;
  const paginated = filtered.slice((page - 1) * size, page * size);

  /* ================= RENDER ================= */
  return (
    <div className="container-fluid">

      {/* ================= FORM ================= */}
      <div className="card shadow mb-4">
        <div className="card-header bg-primary text-white">
          <h5>{editingId ? "Modifier Personnel" : "Ajouter Personnel"}</h5>
        </div>

        <div className="card-body">
          {message && (
            <div className={`alert alert-${message.type}`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <div className="row g-3">

              <div className="col-md-3">
                <input className="form-control" name="matriculePersonnel" placeholder="Matricule" value={form.matriculePersonnel} onChange={handleChange} required />
              </div>

              <div className="col-md-3">
                <input className="form-control" name="prenomPersonnel" placeholder="Prénom" value={form.prenomPersonnel} onChange={handleChange} required />
              </div>

              <div className="col-md-3">
                <input className="form-control" name="nomPersonnel" placeholder="Nom" value={form.nomPersonnel} onChange={handleChange} required />
              </div>

              <div className="col-md-3">
                <input className="form-control" name="emailPersonnel" placeholder="Email" value={form.emailPersonnel} onChange={handleChange} />
              </div>

              <div className="col-md-3">
                <input className="form-control" name="contactPersonnel" placeholder="Contact" value={form.contactPersonnel} onChange={handleChange} />
              </div>

              <div className="col-md-3">
                <input className="form-control" name="adressePersonnel" placeholder="Adresse" value={form.adressePersonnel} onChange={handleChange} />
              </div>

              <div className="col-md-3">
                <select className="form-select" name="service_id" value={form.service_id} onChange={handleChange} required>
                  <option value="">-- Service --</option>
                  {services.map(s => (
                    <option key={s.id} value={s.id}>{s.nomService}</option>
                  ))}
                </select>
              </div>

              <div className="col-md-3">
                <select className="form-select" name="direction_id" value={form.direction_id} onChange={handleChange} required>
                  <option value="">-- Direction --</option>
                  {directions.map(d => (
                    <option key={d.id} value={d.id}>{d.nomDirection}</option>
                  ))}
                </select>
              </div>

              <div className="col-md-3">
                <select className="form-select" name="serviceParent" value={form.serviceParent} onChange={handleChange}>
                  <option value="">-- Service Parent (optionnel) --</option>
                  {directions.map(d => (
                    <option key={d.id} value={d.sigleDirection}>
                      {d.sigleDirection}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-3">
                <input className="form-control" name="sigleServiceParent" placeholder="Sigle Service Parent" value={form.sigleServiceParent} onChange={handleChange} />
              </div>

              <div className="col-md-3">
                <input type="month" className="form-control" name="dateArrivee" value={form.dateArrivee} onChange={handleChange} required />
              </div>

              <div className="col-md-3">
                <input type="file" className="form-control" name="photoPersonnel" accept="image/*" onChange={handleChange} />
              </div>

              {photoPreview && (
                <div className="col-md-2">
                  <img src={photoPreview} alt="Preview" className="img-thumbnail" />
                </div>
              )}

              <div className="col-md-2 form-check mt-4">
                <input className="form-check-input" type="checkbox" name="active" checked={form.active} onChange={handleChange} />
                <label className="form-check-label">Actif</label>
              </div>

              <div className="col-md-12 text-end">
                <button className="btn btn-success">
                  <FaSave /> Enregistrer
                </button>
              </div>

            </div>
          </form>
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="card shadow">
        <div className="card-header d-flex justify-content-between">
          <strong>Résultats</strong>
          <span className="badge bg-secondary">{filtered.length} résultat(s)</span>
        </div>

        <div className="card-body">

          {/* SEARCH */}
          <div className="row g-2 mb-3">
            <div className="col-md-4">
              <input className="form-control" placeholder="Recherche globale..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="col-md-4">
              <select className="form-select" onChange={e => setFilterService(e.target.value)}>
                <option value="">-- Tous services --</option>
                {services.map(s => (
                  <option key={s.id} value={s.nomService}>{s.nomService}</option>
                ))}
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select" onChange={e => setFilterDirection(e.target.value)}>
                <option value="">-- Toutes directions --</option>
                {directions.map(d => (
                  <option key={d.id} value={d.nomDirection}>{d.nomDirection}</option>
                ))}
              </select>
            </div>
          </div>

          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>Matricule</th>
                <th>Nom</th>
                <th>Service</th>
                <th>Direction</th>
                <th>Actif</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map(p => (
                <tr key={p.id}>
                  <td>{p.matriculePersonnel}</td>
                  <td>{p.prenomPersonnel} {p.nomPersonnel}</td>
                  <td>{p.service?.nomService}</td>
                  <td>{p.direction?.nomDirection}</td>
                  <td>{p.active ? "Oui" : "Non"}</td>
                  <td>
                    <Link to={`/personnels/${p.id}`} className="btn btn-info btn-sm me-2">
                      <FaEye />
                    </Link>
                    <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(p)}>
                      <FaEdit />
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* PAGINATION */}
          <div className="d-flex justify-content-between">
            <select className="form-select w-auto" value={size} onChange={e => setSize(+e.target.value)}>
              {[5, 10, 20, 50].map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>

            <div>
              <button className="btn btn-outline-secondary me-2" disabled={page === 1} onClick={() => setPage(page - 1)}>◀</button>
              Page {page} / {totalPages}
              <button className="btn btn-outline-secondary ms-2" disabled={page === totalPages} onClick={() => setPage(page + 1)}>▶</button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
