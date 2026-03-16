import { useEffect, useMemo, useState } from "react";
import { Search, Trash2, Plane, Building2 } from "lucide-react";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

/* =======================
   CHART REGISTER
======================= */
ChartJS.register(ArcElement, Tooltip, Legend);

const VolParCompagnie = () => {
  const [vols, setVols] = useState([]);
  const [compagnies, setCompagnies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔽 Filtre zone pour multi-donut
  const [selectedZone, setSelectedZone] = useState("ALL");

  /* =======================
     FETCH DATA
  ======================= */
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [volsRes, compagniesRes] = await Promise.all([
        fetch("http://localhost:8085/api/vols"),
        fetch("http://localhost:8085/api/compagnies"),
      ]);

      const volsData = volsRes.ok ? await volsRes.json() : [];
      const compagniesData = compagniesRes.ok ? await compagniesRes.json() : [];

      setVols(Array.isArray(volsData) ? volsData : []);
      setCompagnies(Array.isArray(compagniesData) ? compagniesData : []);
    } catch (err) {
      console.error("Erreur chargement données", err);
      setVols([]);
      setCompagnies([]);
    } finally {
      setLoading(false);
    }
  };

  /* =======================
     FILTRAGE TABLE
  ======================= */
  const compagniesAvecVols = useMemo(() => {
    const term = search.toLowerCase();

    return compagnies
      .map((c) => {
        let volsCompagnie = vols.filter(
          (v) => v.compagnie?.id === c.id
        );

        if (term) {
          volsCompagnie = volsCompagnie.filter(
            (v) =>
              v.codeVol?.toLowerCase().includes(term) ||
              v.descVol?.toLowerCase().includes(term) ||
              v.zone?.toLowerCase().includes(term)
          );
        }

        return { ...c, vols: volsCompagnie };
      })
      .filter((c) => c.vols.length > 0 || !search);
  }, [vols, compagnies, search]);

  /* =======================
     SUPPRESSION
  ======================= */
  const supprimerVol = async (id) => {
    if (!window.confirm("Supprimer ce vol ?")) return;
    try {
      await fetch(`http://localhost:8085/api/vols/${id}`, {
        method: "DELETE",
      });
      setVols((prev) => prev.filter((v) => v.id !== id));
    } catch (error) {
      console.error("Erreur suppression vol", error);
    }
  };

  /* =======================
     MULTI-DONUT FILTRÉ PAR ZONE
  ======================= */
  const donutsParCompagnie = useMemo(() => {
    return compagnies
      .map((c) => {
        let volsC = vols.filter((v) => v.compagnie?.id === c.id);

        if (selectedZone !== "ALL") {
          volsC = volsC.filter((v) => v.zone === selectedZone);
        }

        const arrivees = volsC.filter((v) => v.zone === "ARRIVEE").length;
        const departs = volsC.filter((v) => v.zone === "DEPART").length;
        const total = arrivees + departs;

        if (total === 0) return null;

        return {
          id: c.id,
          nom: c.nomCompagnie,
          total,
          data: {
            labels: ["Arrivées", "Départs"],
            datasets: [
              {
                data: [arrivees, departs],
                backgroundColor: ["#198754", "#ffc107"],
              },
            ],
          },
        };
      })
      .filter(Boolean);
  }, [vols, compagnies, selectedZone]);

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" },
    },
  };

  /* =======================
     RENDER
  ======================= */
  return (
    <font face='time new roman'>
    <div className="container-fluid p-4">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white d-flex align-items-center gap-2">
          <Building2 size={20} />
          <strong>Vols par compagnie</strong>
        </div>

        <div className="card-body">
          {/* SEARCH */}
          <div className="row mb-3">
            <div className="col-md-4">
              <div className="input-group">
                <span className="input-group-text">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Rechercher un vol..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* MULTI DONUT FILTRÉ */}
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-light fw-bold">
              🍩 Multi-donut comparatif par zone
            </div>

            <div className="card-body">
              <div className="row mb-3">
                <div className="col-md-3">
                  <select
                    className="form-select"
                    value={selectedZone}
                    onChange={(e) => setSelectedZone(e.target.value)}
                  >
                    <option value="ALL">Toutes les zones</option>
                    <option value="ARRIVEE">Arrivées</option>
                    <option value="DEPART">Départs</option>
                  </select>
                </div>
              </div>

              <div className="row">
                {donutsParCompagnie.map((d) => (
                  <div
                    key={d.id}
                    className="col-xl-3 col-lg-4 col-md-6 mb-4"
                  >
                    <div className="card h-100">
                      <div className="card-body">
                        <h6 className="text-center fw-bold mb-2">
                          {d.nom}
                        </h6>
                        <div style={{ height: 220 }}>
                          <Doughnut
                            data={d.data}
                            options={donutOptions}
                          />
                        </div>
                        <div className="text-center mt-2">
                          <span className="badge bg-secondary">
                            Total : {d.total}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {donutsParCompagnie.length === 0 && (
                  <p className="text-center text-muted">
                    Aucune donnée disponible pour cette zone
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* TABLE */}
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" />
            </div>
          ) : (
            compagniesAvecVols.map((compagnie) => (
              <div key={compagnie.id} className="mb-4">
                <h5 className="mb-2 text-primary">
                  <Plane size={18} className="me-2" />
                  {compagnie.nomCompagnie}
                  <span className="badge bg-secondary ms-2">
                    {compagnie.vols.length}
                  </span>
                </h5>

                <div className="table-responsive">
                  <table className="table table-bordered table-sm">
                    <thead className="table-light">
                      <tr>
                        <th>Code</th>
                        <th>Description</th>
                        <th>Zone</th>
                        <th style={{ width: 60 }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {compagnie.vols.map((vol) => (
                        <tr key={vol.id}>
                          <td>{vol.codeVol}</td>
                          <td>{vol.descVol}</td>
                          <td>
                            <span
                              className={`badge ${
                                vol.zone === "ARRIVEE"
                                  ? "bg-success"
                                  : "bg-warning text-dark"
                              }`}
                            >
                              {vol.zone}
                            </span>
                          </td>
                          <td className="text-center">
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => supprimerVol(vol.id)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
    </font>
  );
};

export default VolParCompagnie;
