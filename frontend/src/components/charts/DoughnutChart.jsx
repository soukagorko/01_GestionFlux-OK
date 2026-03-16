import React from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutChart = ({ data, title }) => {
  const chartData = {
    labels: data.labels || ["Arrivée", "Départ", "Transit", "Autre"],
    datasets: [
      {
        data: data.values || [44, 32, 16, 8],
        backgroundColor: [
          "#6f42c1",
          "#fd7e14",
          "#20c997",
          "#ffc107",
        ],
        borderWidth: 0,
        cutout: "60%",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            return `${context.label}: ${context.parsed}%`;
          },
        },
      },
    },
  };

  return (
    <div className="chart-container">
      <h5 className="chart-title">{title}</h5>
      <div style={{ height: "300px", position: "relative" }}>
        <Doughnut data={chartData} options={options} />
        <div className="position-absolute" style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
          {data.values?.map((val, idx) => (
            <div key={idx} className="d-flex align-items-center mb-1" style={{ fontSize: "12px" }}>
              <span
                className="me-2"
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: chartData.datasets[0].backgroundColor[idx],
                }}
              ></span>
              {val}%
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoughnutChart;
