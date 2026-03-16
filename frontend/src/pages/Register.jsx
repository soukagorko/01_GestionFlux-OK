import React, { useState, useEffect, useContext } from "react";
import { Form, Button, Alert, Spinner, Row, Col } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext.jsx";
import axios from "../api/axios";
import airportBg from '../assets/airport-background.jpg';

const Register = () => {

  const [formData, setFormData] = useState({
    prenom: "",
    nom: "",
    contact: "",
    serviceId: "",
    role: "",
    username: "",
    password: "",
    confirmPassword: "",
    forcePasswordChange: true, // ✅ par défaut
  });

  const [roles, setRoles] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRolesAndServices();
  }, []);

  const fetchRolesAndServices = async () => {
    try {
      const [rolesRes, servicesRes] = await Promise.all([
        axios.get("/roles"),
        axios.get("/services"),
      ]);
      setRoles(rolesRes.data || []);
      setServices(servicesRes.data || []);
    } catch (err) {
      console.error("Error fetching roles and services:", err);
      // Use default values for demo
      setRoles([
        { id: 1, nomRole: "ADMIN" },
        { id: 2, nomRole: "USER" },
        { id: 3, nomRole: "AUTRE" },
      ]);
      setServices([
        { id: 1, nomService: "Service Immigration" },
        { id: 2, nomService: "Service Émigration" },
        { id: 3, nomService: "Service Transit" },
      ]);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }

    setLoading(true);

    try {
      // await register({
      //   prenom: formData.prenom,
      //   nom: formData.nom,
      //   contact: formData.contact,
      //   serviceId: formData.serviceId,
      //   role: formData.role,
      //   username: formData.username,
      //   password: formData.password,
      // });

      await register({
        prenom: formData.prenom,
        nom: formData.nom,
        contact: formData.contact,
        serviceId: formData.serviceId,
        role: formData.role,
        username: formData.username,
        password: formData.password,
        forcePasswordChange: formData.forcePasswordChange, // ✅ IMPORTANT
      });
      setSuccess("Inscription réussie ! Vous pouvez maintenant vous connecter.");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'inscription.");
    } finally {
      setLoading(false);
    }
  };

  return (

    <div
          className="min-h-screen flex items-center justify-center p-4"
          style={{
            backgroundImage: `url(${airportBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >

    <div className="login-page">
      <div className="login-card" style={{ maxWidth: "600px" }}>
        <div className="text-center mb-4">
          <i className="bi bi-person-plus-fill fs-1 text-primary"></i>
          <h2 className="login-title mt-3">Inscription</h2>
          <p className="text-muted">Créer un nouveau compte</p>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Prénom</Form.Label>
                <Form.Control
                  type="text"
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleChange}
                  placeholder="Votre prénom"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Nom</Form.Label>
                <Form.Control
                  type="text"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  placeholder="Votre nom"
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Contact</Form.Label>
                <Form.Control
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Numéro de téléphone"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Service</Form.Label>
                <Form.Select
                  name="serviceId"
                  value={formData.serviceId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Sélectionner un service</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.nomService}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Rôle</Form.Label>
                <Form.Select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                >
                  <option value="">Sélectionner un rôle</option>
                  {roles.map((role) => (
                    <option key={role.id} value={role.nomRole}>
                      {role.nomRole}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Nom d'utilisateur</Form.Label>
                <Form.Control
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Nom d'utilisateur"
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Mot de passe</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Mot de passe"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Confirmer mot de passe</Form.Label>
                <Form.Control
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirmer le mot de passe"
                  required
                />
              </Form.Group>
            </Col>
          </Row>
                  {/*  */}
          <Form.Group className="mb-4">
            <Form.Label className="fw-semibold">
              Sécurité du mot de passe
            </Form.Label>

            <div className="mt-2">
              <Form.Check
                type="radio"
                label="Forcer le changement du mot de passe à la première connexion (recommandé)"
                name="forcePasswordChange"
                id="force-password-yes"
                checked={formData.forcePasswordChange === true}
                onChange={() =>
                  setFormData({ ...formData, forcePasswordChange: true })
                }
              />

              <Form.Check
                type="radio"
                label="Autoriser l'utilisateur à garder ce mot de passe"
                name="forcePasswordChange"
                id="force-password-no"
                className="mt-2"
                checked={formData.forcePasswordChange === false}
                onChange={() =>
                  setFormData({ ...formData, forcePasswordChange: false })
                }
              />
            </div>
          </Form.Group>
                {/*  */}
          <Button
            type="submit"
            variant="primary"
            className="w-100 py-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner size="sm" className="me-2" />
                Inscription...
              </>
            ) : (
              <>
                <i className="bi bi-person-plus me-2"></i>
                S'inscrire
              </>
            )}
          </Button>
        </Form>

        <div className="text-center mt-4">
          <p className="text-muted">
            Déjà un compte ?{" "}
            <Link to="/login" className="text-primary text-decoration-none">
              Se connecter
            </Link>
          </p>
        </div>

        <hr/>

        <div className="text-end mt-4">
          <p className="text-muted">
            <Link to="/" className="text-warning text-decoration-none">
              Retour au Dashboard
            </Link>
          </p>
        </div>

      </div>
    </div>
    </div>
  );
};

export default Register;
