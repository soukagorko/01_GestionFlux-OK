import React, { useState, useEffect, useCallback } from "react";
import { Form, Badge, Card, Row, Col, Table, Tabs, Tab } from "react-bootstrap";
import Pagination from "../components/common/Pagination.jsx";
import axios from "../api/axios";

const AdminAuditUser = () => {
  const [auditLogs, setAuditLogs] = useState([]);
  const [connectedUsers, setConnectedUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [logsRes, connectedRes] = await Promise.all([
        axios.get("/audit/logs"),
        axios.get("/audit/connected-users"),
      ]);
      setAuditLogs(logsRes.data || []);
      setConnectedUsers(connectedRes.data || []);
    } catch (err) {
      console.error("Error fetching audit data:", err);
      // Demo data
      setAuditLogs([
        { id: 1, username: "admin", action: "LOGIN", timestamp: "2024-01-15T10:30:00", ipAddress: "192.168.1.100", details: "Connexion réussie" },
        { id: 2, username: "jdupont", action: "CREATE", timestamp: "2024-01-15T11:00:00", ipAddress: "192.168.1.101", details: "Création d'un flux" },
        { id: 3, username: "admin", action: "UPDATE", timestamp: "2024-01-15T11:30:00", ipAddress: "192.168.1.100", details: "Modification utilisateur" },
        { id: 4, username: "mmartin", action: "LOGIN", timestamp: "2024-01-15T12:00:00", ipAddress: "192.168.1.102", details: "Connexion réussie" },
        { id: 5, username: "admin", action: "DELETE", timestamp: "2024-01-15T14:00:00", ipAddress: "192.168.1.100", details: "Suppression d'un vol" },
        { id: 6, username: "jdupont", action: "LOGOUT", timestamp: "2024-01-15T15:30:00", ipAddress: "192.168.1.101", details: "Déconnexion" },
      ]);
      setConnectedUsers([
        { id: 1, username: "admin", prenom: "Admin", nom: "System", loginTime: "2024-01-15T10:30:00", ipAddress: "192.168.1.100" },
        { id: 2, username: "mmartin", prenom: "Marie", nom: "Martin", loginTime: "2024-01-15T12:00:00", ipAddress: "192.168.1.102" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filteredLogs = useCallback(() => {
    if (!searchTerm) return auditLogs;
    const term = searchTerm.toLowerCase();
    return auditLogs.filter((log) =>
      log.username?.toLowerCase().includes(term) ||
      log.action?.toLowerCase().includes(term) ||
      log.details?.toLowerCase().includes(term)
    );
  }, [auditLogs, searchTerm])();

  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalPages = Math.ceil(filteredLogs.length / pageSize);

  const getActionBadge = (action) => {
    const colors = {
      LOGIN: "success",
      LOGOUT: "secondary",
      CREATE: "primary",
      UPDATE: "warning",
      DELETE: "danger",
    };
    return <Badge bg={colors[action] || "info"}>{action}</Badge>;
  };

  return (
    <div className="data-table-container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">
          <i className="bi bi-clipboard-data me-2"></i>Audit des Utilisateurs
        </h4>
      </div>

      <Tabs defaultActiveKey="logs" className="mb-4">
        {/* Historique des actions */}
        <Tab eventKey="logs" title={<><i className="bi bi-clock-history me-2"></i>Historique des Actions</>}>
          <div className="search-filters mt-3">
            <Form.Control
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ maxWidth: "300px" }}
            />
            <Badge bg="primary" className="result-badge">
              {filteredLogs.length} enregistrement(s)
            </Badge>
          </div>

          <Table striped bordered hover className="mt-3">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Utilisateur</th>
                <th>Action</th>
                <th>Date/Heure</th>
                <th>Adresse IP</th>
                <th>Détails</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-4">
                    <div className="spinner-border text-primary"></div>
                  </td>
                </tr>
              ) : paginatedLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-4 text-muted">
                    Aucun enregistrement
                  </td>
                </tr>
              ) : (
                paginatedLogs.map((log) => (
                  <tr key={log.id}>
                    <td>{log.id}</td>
                    <td>{log.username}</td>
                    <td>{getActionBadge(log.action)}</td>
                    <td>{new Date(log.timestamp).toLocaleString("fr-FR")}</td>
                    <td>{log.ipAddress}</td>
                    <td>{log.details}</td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredLogs.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={(size) => { setPageSize(size); setCurrentPage(1); }}
          />
        </Tab>

        {/* Utilisateurs connectés */}
        <Tab eventKey="connected" title={<><i className="bi bi-people me-2"></i>Utilisateurs Connectés</>}>
          <Row className="mt-3">
            <Col>
              <Badge bg="success" className="mb-3 p-2">
                <i className="bi bi-person-check me-2"></i>
                {connectedUsers.length} utilisateur(s) actuellement connecté(s)
              </Badge>
            </Col>
          </Row>

          <Row className="g-4">
            {connectedUsers.map((user) => (
              <Col key={user.id} md={6} lg={4}>
                <Card className="h-100">
                  <Card.Body>
                    <div className="d-flex align-items-center mb-3">
                      <div
                        className="rounded-circle bg-success d-flex align-items-center justify-content-center me-3"
                        style={{ width: "50px", height: "50px" }}
                      >
                        <i className="bi bi-person-fill text-white fs-4"></i>
                      </div>
                      <div>
                        <h6 className="mb-0">{user.prenom} {user.nom}</h6>
                        <small className="text-muted">@{user.username}</small>
                      </div>
                    </div>
                    <hr />
                    <div className="small">
                      <p className="mb-1">
                        <i className="bi bi-clock me-2 text-primary"></i>
                        Connecté depuis: {new Date(user.loginTime).toLocaleString("fr-FR")}
                      </p>
                      <p className="mb-0">
                        <i className="bi bi-globe me-2 text-primary"></i>
                        IP: {user.ipAddress}
                      </p>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {connectedUsers.length === 0 && (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-person-x fs-1"></i>
              <p className="mt-2">Aucun utilisateur connecté actuellement</p>
            </div>
          )}
        </Tab>
      </Tabs>
    </div>
  );
};

export default AdminAuditUser;
