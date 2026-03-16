import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../api/axios";
import { QRCodeCanvas } from "qrcode.react";
import SignatureCanvas from "react-signature-canvas";

export default function PersonnelDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [personnel, setPersonnel] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const sigRef = useRef(null);
  const [signature, setSignature] = useState(null);

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(`/personnels/${id}`);
        setPersonnel(res.data);

        const hist = await axios.get(
          `/historique-impressions/personnel/${id}`
        );
        setHistory(hist.data);
      } catch (e) {
        setError("Impossible de charger les données");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  /* ================= PRINT ================= */
  const printHtml = (html) => {
    if (!html) return;

    const win = window.open("", "", "width=900,height=700");
    win.document.write(`
      <html>
        <head>
          <title>Impression</title>
          <link rel="stylesheet"
            href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css">
          <style>
            body { padding: 20px; }
            .card { page-break-inside: avoid; }
          </style>
        </head>
        <body>${html}</body>
      </html>
    `);
    win.document.close();
    win.focus();
    win.print();
    win.close();
  };

  // const logImpression = async (type) => {
  //   try {
  //     await axios.post("/historique-impressions", null, {
  //       params: {
  //         personnelId: personnel.id,
  //         typeImpression: type,
  //         page: "PersonnelDetail"
  //       }
  //     });
  //   } catch (e) {
  //     console.warn("Audit impression non enregistré");
  //   }
  // };

  const logImpression = async (type) => {
    if (!personnel?.id) return; // ✅ sécurité absolue

    try {
      await axios.post("/historique-impressions", null, {
        params: {
          personnelId: personnel.id,
          typeImpression: type,
          page: "PersonnelDetail"
        }
      });
    } catch (e) {
      console.warn("Audit impression non enregistré");
    }
  };

  // if (loading) return <div className="alert alert-info">Chargement...</div>;
  // if (error) return <div className="alert alert-danger">{error}</div>;

  if (loading) {
    return <div className="alert alert-info">Chargement...</div>;
  }

  if (!personnel) {
    return <div className="alert alert-danger">Personnel introuvable</div>;
  }


  return (
    <div className="container-fluid">

      <div className="d-flex justify-content-between mb-3">
        <h4>Fiche Personnel</h4>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          ⬅ Retour
        </button>
      </div>

      {/* ACTIONS */}
      <div className="mb-3">
        <button
          className="btn btn-outline-primary me-2"
          onClick={async () => {
            await logImpression("BADGE_RECTO");
            printHtml(document.getElementById("badge-front")?.innerHTML);
          }}
        >
          🪪 Badge Recto
        </button>

        <button
          className="btn btn-outline-secondary me-2"
          onClick={async () => {
            await logImpression("BADGE_VERSO");
            printHtml(document.getElementById("badge-back")?.innerHTML);
          }}
        >
          🔁 Badge Verso
        </button>

        <button
          className="btn btn-outline-dark"
          onClick={async () => {
            await logImpression("RECTO_VERSO");
            const html =
              document.getElementById("badge-front")?.innerHTML +
              "<div style='page-break-after:always'></div>" +
              document.getElementById("badge-back")?.innerHTML;
            printHtml(html);
          }}
        >
          🖨️ Recto + Verso
        </button>
      </div>

      {/* BADGE RECTO */}
      <div id="badge-front" className="card shadow mb-3" style={{ width: 350 }}>
        <div className="card-body text-center">
          <img
            src={
              personnel.photoPersonnel
                ? `http://localhost:8085/uploads/${personnel.photoPersonnel}`
                : "https://via.placeholder.com/100"
                // "/avatar-default.png"

            }
            className="rounded-circle mb-2"
            width="100"
            height="100"
            alt=""
          />
          <h6>{personnel.prenomPersonnel} {personnel.nomPersonnel}</h6>
          <small>{personnel.matriculePersonnel}</small>
        </div>
      </div>

      {/* BADGE VERSO */}
      <div id="badge-back" className="card shadow mb-3" style={{ width: 350 }}>
        <div className="card-body text-center">
          <QRCodeCanvas
            value={`MATRICULE:${personnel.matriculePersonnel}
NOM:${personnel.prenomPersonnel} ${personnel.nomPersonnel}`}
            size={120}
            includeMargin
          />
        </div>
      </div>

      {/* SIGNATURE */}
      <div className="card shadow mb-3">
        <div className="card-header bg-secondary text-white">
          Signature RH
        </div>
        <div className="card-body">
          <SignatureCanvas
            ref={sigRef}
            penColor="black"
            canvasProps={{ width: 400, height: 150, className: "border w-100" }}
          />
          <button
            className="btn btn-success mt-2"
            onClick={() => setSignature(sigRef.current.toDataURL())}
          >
            Valider signature
          </button>
          {signature && <img src={signature} alt="sig" className="mt-2" />}
        </div>
      </div>

      {/* HISTORIQUE */}
      <div className="card shadow">
        <div className="card-header bg-warning">
          Historique des impressions
        </div>
        <div className="card-body table-responsive">
          <table className="table table-sm table-bordered">
            <thead>
              <tr>
                <th>Date</th>
                <th>Utilisateur</th>
                <th>Rôle</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {history.map(h => (
                <tr key={h.id}>
                  <td>{new Date(h.dateImpression).toLocaleString()}</td>
                  <td>{h.username}</td>
                  <td>{h.role}</td>
                  <td>{h.typeImpression}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
