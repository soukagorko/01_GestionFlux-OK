import React, { useState, useContext } from "react";
import { Form, Button, Alert, Spinner } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext.jsx";
import airportBg from '../assets/airport-background.jpg';

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await login(formData);
      if (result?.forcePasswordChange === true) {
        navigate("/change-password");
      } else {
        navigate("/dashboard");
      }

    } catch (err) {
      setError(err.response?.data?.message || "Erreur de connexion. Vérifiez vos identifiants.");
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
      <div className="login-card">
        <div className="text-center mb-4">
          <i className="bi bi-airplane-engines fs-1 text-primary"></i>
          <h2 className="login-title mt-3">Gestion Flux Migratoire à l'AIBD</h2>
          <p className="text-muted">Connectez-vous à votre compte</p>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Nom d'utilisateur</Form.Label>
            <Form.Control
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Entrez votre nom d'utilisateur"
              required
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Mot de passe</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Entrez votre mot de passe"
              required
            />
          </Form.Group>

          <Button
            type="submit"
            variant="primary"
            className="w-100 py-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner size="sm" className="me-2" />
                Connexion...
              </>
            ) : (
              <>
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Se Connecter
              </>
            )}
          </Button>
        </Form>

        <div className="text-center mt-4">
          <p className="text-muted">
            Pas encore de compte ?{" "}
            <Link to="/register" className="text-primary text-decoration-none">
              S'inscrire
            </Link>
          </p>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Login;
