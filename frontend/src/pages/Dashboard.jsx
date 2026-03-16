import React, { useEffect, useState } from "react";
import { Row, Col } from "react-bootstrap";
import BarChart from "../components/charts/BarChart.jsx";
import axios from "../api/axios";

const Dashboard = () => {
  //
  const AnimatedNumber = ({ value, duration = 800 }) => {
  const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
      let start = 0;
      const startTime = performance.now();

      const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const current = Math.floor(progress * value);
        setDisplayValue(current);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }, [value, duration]);

    return <span>{displayValue.toLocaleString()}</span>;
  };

  // const [stats, setStats] = useState(null);
  const [stats, setStats] = useState({
    jour: { arrivee: 0, depart: 0 },
    semaine: { arrivee: 0, depart: 0 },
    mois: { arrivee: 0, depart: 0 },
    annee: { arrivee: 0, depart: 0 }
  });
  //
  const [weeklyChart, setWeeklyChart] = useState(null);
  const [monthlyChart, setMonthlyChart] = useState(null);
  const [topVolsChart, setTopVolsChart] = useState(null);

  const [year, setYear] = useState(new Date().getFullYear());
  const [compagnieId, setCompagnieId] = useState(null);
  const [compagnies, setCompagnies] = useState([]);
  const [loading, setLoading] = useState(true);

  const mapCompareData = (data) => ({
    labels: data.map(d => d.label),
    datasets: [
      { label: "Arrivée", data: data.map(d => d.arrivee) },
      { label: "Départ", data: data.map(d => d.depart) }
    ]
  });

  useEffect(() => {
    axios.get("/compagnies").then(res => setCompagnies(res.data));
  }, []);

  useEffect(() => {

    const params = {};
    if (year) params.year = year;
    if (compagnieId) params.compagnieId = compagnieId;

    setLoading(true);

    Promise.all([
      axios.get("/dashboard/kpis", { params }),
      axios.get("/dashboard/weekly-compare", { params }),
      axios.get("/dashboard/monthly-compare", { params }),
      axios.get("/dashboard/top-vols-compare", { params })
    ])
    .then(([kpiRes, weekRes, monthRes, topRes]) => {

      setStats(kpiRes.data);
      setWeeklyChart(mapCompareData(weekRes.data));
      setMonthlyChart(mapCompareData(monthRes.data));
      setTopVolsChart(mapCompareData(topRes.data));

    })
    .finally(() => setLoading(false));

  }, [year, compagnieId]);

  if (loading || !stats) {
    return <div className="text-center mt-5">Chargement...</div>;
  }

  //
  const statCards = [
    {
      title: "Flux du Jour",
      arrivee: stats.jour?.arrivee ?? 0,
      depart: stats.jour?.depart ?? 0,
      color: "#0d6efd"
    },
    {
      title: "Flux de la semaine",
      arrivee: stats.semaine?.arrivee ?? 0,
      depart: stats.semaine?.depart ?? 0,
      color: "#fd7e14"
    },
    {
      title: "Flux du mois",
      arrivee: stats.mois?.arrivee ?? 0,
      depart: stats.mois?.depart ?? 0,
      color: "#dc3545"
    },
    {
      title: "Flux dans l'année",
      arrivee: stats.annee?.arrivee ?? 0,
      depart: stats.annee?.depart ?? 0,
      color: "#198754"
    }
  ];

//

  return (
    <div className="dashboard-bg">

      {/* KPI CARDS */}
        <Row className="mb-4">
          {statCards.map((card, index) => (
            <Col md={3} key={index}>
              <div
                style={{
                  backgroundColor: card.color,
                  color: "#ffffff",
                  padding: "20px",
                  borderRadius: "10px",
                  fontWeight: "600",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.15)"
                }}
              >
                <div style={{ fontSize: "14px" }}>{card.title}</div>

                <div style={{ fontSize: "22px" }}>
                  <AnimatedNumber value={card.arrivee} /> /{" "}
                  <AnimatedNumber value={card.depart} />
                </div>
              </div>
            </Col>
          ))}
        </Row>
        {/*  */}

      {/* FILTRES */}
      <Row className="mb-4">
        <Col md={3}>
          <select
            className="form-select"
            value={year}
            onChange={e => setYear(e.target.value)}
          >
            {[2024, 2025, 2026].map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </Col>

        <Col md={4}>
          <select
            className="form-select"
            value={compagnieId || ""}
            onChange={e => setCompagnieId(e.target.value || null)}
          >
            <option value="">Toutes les compagnies</option>
            {compagnies.map(c => (
              <option key={c.id} value={c.id}>
                {c.nomCompagnie}
              </option>
            ))}
          </select>
        </Col>
      </Row>

      {/* GRAPHS */}
      <Row className="mb-4">
        <Col>
          <BarChart data={weeklyChart} title="7 JOURS (ARRIVEE vs DEPART)" />
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <BarChart data={monthlyChart} title="12 MOIS (ARRIVEE vs DEPART)" />
        </Col>
      </Row>

      <Row>
        <Col>
          <BarChart data={topVolsChart} title="TOP 5 VOLS" />
        </Col>
      </Row>

    </div>
  );
};

export default Dashboard;
