import React, { useEffect, useState } from "react";
import axios from "../api/axios";

export default function AuditUsersStatus() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    axios.get("/audit/users-status")
      .then(res => setLogs(res.data || []))
      .catch(e => setErr(e.response?.data || "Erreur chargement audit"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Chargement...</div>;
  if (err) return <div className="alert alert-danger">{String(err)}</div>;

  return (
    <div className="container">
      <h3 className="mb-3">Audit – Activation / Désactivation utilisateurs</h3>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Date</th>
            <th>Administrateur</th>
            <th>Action</th>
            <th>Utilisateur concerné</th>
          </tr>
        </thead>
        <tbody>
          {logs.map(l => (
            <tr key={l.id}>
              <td>{new Date(l.createdAt).toLocaleString()}</td>
              <td>{l.username}</td>
              <td>
                {l.action === "USER_DEACTIVATED"
                  ? <span className="badge bg-danger">Désactivé</span>
                  : <span className="badge bg-success">Activé</span>
                }
              </td>
              {/* <td>{l.details?.replace("TARGET=", "")}</td> */}
              <td>
                {l.details
                    ? l.details.replace("TARGET=", "")
                    : <span className="text-muted">—</span>
                }
                </td>
            </tr>
          ))}
          {logs.length === 0 && (
            <tr>
              <td colSpan={4} className="text-center">
                Aucun audit trouvé
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
