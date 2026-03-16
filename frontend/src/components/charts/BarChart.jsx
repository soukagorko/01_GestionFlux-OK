// import React from "react";
// import { Bar } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
// } from "chart.js";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend
// );

// const BarChart = ({ data, title }) => {
//   const chartData = {
//     labels: data.labels || ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"],
//     datasets: [
//       {
//         label: "Flux",
//         data: data.values || [120, 190, 150, 180, 200, 170, 185, 195, 160, 140, 175, 210],
//         backgroundColor: "#6f42c1",
//         borderRadius: 4,
//       },
//     ],
//   };

//   const options = {
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: {
//         display: false,
//       },
//     },
//     scales: {
//       y: {
//         beginAtZero: true,
//         ticks: {
//           callback: (value) => value,
//         },
//       },
//     },
//   };

//   return (
//     <div className="chart-container">
//       <h5 className="chart-title">{title}</h5>
//       <div style={{ height: "300px" }}>
//         <Bar data={chartData} options={options} />
//       </div>
//     </div>
//   );
// };

// export default BarChart;


// BarChart.jsx
import React, { useEffect, useRef } from "react";
import {
  Chart,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title,
} from "chart.js";

Chart.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title
);

const BarChart = ({ data, title }) => {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!data || !data.labels || !data.datasets) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    chartRef.current = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels: data.labels,
        datasets: [
          {
            label: "Arrivée",
            data: data.datasets[0].data,
            backgroundColor: "#ffc107", // 🟡 JAUNE
            borderRadius: 4,
            barThickness: 28,
          },
          {
            label: "Départ",
            data: data.datasets[1].data,
            backgroundColor: "#0d6efd", // 🔵 BLEU
            borderRadius: 4,
            barThickness: 28,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
          legend: {
            position: "top",
            labels: {
              boxWidth: 14,
              usePointStyle: true,
            },
          },
          title: {
            display: true,
            text: title,
            font: {
              size: 16,
              weight: "bold",
            },
          },
        },

        scales: {
          x: {
            stacked: false, // 🔥 OBLIGATOIRE : côte à côte
            grid: {
              display: false,
            },
          },
          y: {
            stacked: false, // 🔥 OBLIGATOIRE : côte à côte
            beginAtZero: true,
            grid: {
              color: "#f0f0f0",
            },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [data, title]);

  return (
    <div style={{ height: "400px" }}>
      <canvas ref={canvasRef}></canvas>
    </div>
  );
};

export default BarChart;
