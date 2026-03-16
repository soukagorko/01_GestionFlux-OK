import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import { QRCodeCanvas } from "qrcode.react";

export default function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    axios.get("/auth/me")
      .then(res => setProfile(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!profile) {
    return <div className="text-center mt-5">Chargement du profil...</div>;
  }

  //
  function formatDate(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleString();
  }


  const qrData = JSON.stringify(profile, null, 2);

  return (
    <div className="container-fluid py-4">
      <div className="col-lg-11 mx-auto">
        <div className="card shadow-sm">
          <div className="card-header bg-primary text-white text-center">
            <h5 className="mb-0">Mon Profil</h5>
          </div>

          <div className="card-body">
            <div className="row">
              {/* ================= LEFT ================= */}
              <div className="col-md-7 border-end">
                <h6 className="mb-3 text-secondary">
                  Informations utilisateur
                </h6>

                <Info label="ID" value={profile.id} />
                <Info label="Prénom" value={profile.prenom} />
                <Info label="Nom" value={profile.nom} />
                <Info label="Contact" value={profile.contact} />
                <Info label="Username" value={profile.username} />

                <Info
                  label="Rôle"
                  value={
                    <span className="badge bg-info text-dark">
                      {profile.role}
                    </span>
                  }
                />

                <Info
                  label="Dernière connexion"
                  value={formatDate(profile.lastLoginAt)}
                />

                <hr />

                <h6 className="mb-3 text-secondary">Service</h6>

                <Info label="Nom service" value={profile.nomService} />
                <Info label="Sigle service" value={profile.sigleService} />
              </div>

              {/* ================= RIGHT ================= */}
              <div className="col-md-5 text-center">
                <h6 className="mb-3 text-secondary">QR Code Profil</h6>
                <QRCodeCanvas value={qrData} size={220} level="H" />
                <p className="mt-3 text-muted small">
                  Scanner pour afficher les informations complètes du profil.
                </p>
              </div>
            </div>
          </div>

          <div className="card-footer text-center text-muted small">
            Session sécurisée · Accès personnel
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="row mb-3">
      <div className="col-sm-4 fw-bold">{label}</div>
      <div className="col-sm-8">{value || "—"}</div>
    </div>
  );
}
