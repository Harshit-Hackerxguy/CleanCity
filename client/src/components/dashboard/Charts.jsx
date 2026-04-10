import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from 'chart.js';
import './Charts.css';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function Charts({ stats }) {
  const statusData = {
    labels: ['Reported', 'In Progress', 'Cleaned'],
    datasets: [{
      data: [stats?.reported || 0, stats?.inProgress || 0, stats?.cleaned || 0],
      backgroundColor: ['rgba(51, 102, 255, 0.8)', 'rgba(255, 136, 0, 0.8)', 'rgba(0, 255, 136, 0.8)'],
      borderColor: ['#3366ff', '#ff8800', '#00ff88'],
      borderWidth: 2,
      hoverOffset: 8
    }]
  };

  const severityData = {
    labels: ['Low', 'Medium', 'High'],
    datasets: [{
      label: 'Reports',
      data: [stats?.lowSeverity || 0, stats?.mediumSeverity || 0, stats?.highSeverity || 0],
      backgroundColor: ['rgba(0, 255, 136, 0.6)', 'rgba(255, 136, 0, 0.6)', 'rgba(255, 51, 85, 0.6)'],
      borderColor: ['#00ff88', '#ff8800', '#ff3355'],
      borderWidth: 2,
      borderRadius: 8,
      borderSkipped: false
    }]
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: 'rgba(255,255,255,0.7)',
          font: { family: 'Inter', size: 12 },
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 10
        }
      },
      tooltip: {
        backgroundColor: 'rgba(18, 18, 26, 0.9)',
        titleColor: '#fff',
        bodyColor: 'rgba(255,255,255,0.8)',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        titleFont: { family: 'Inter', weight: '600' },
        bodyFont: { family: 'Inter' }
      }
    }
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(18, 18, 26, 0.9)',
        titleColor: '#fff',
        bodyColor: 'rgba(255,255,255,0.8)',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        titleFont: { family: 'Inter', weight: '600' },
        bodyFont: { family: 'Inter' }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: 'rgba(255,255,255,0.5)', font: { family: 'Inter', size: 12 } },
        border: { display: false }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: {
          color: 'rgba(255,255,255,0.5)',
          font: { family: 'Inter', size: 12 },
          stepSize: 1
        },
        border: { display: false },
        beginAtZero: true
      }
    }
  };

  return (
    <div className="charts-grid">
      <div className="chart-card glass-card">
        <h3 className="chart-title">Status Distribution</h3>
        <div className="chart-container donut">
          <Doughnut data={statusData} options={donutOptions} />
        </div>
      </div>
      <div className="chart-card glass-card">
        <h3 className="chart-title">Severity Breakdown</h3>
        <div className="chart-container bar">
          <Bar data={severityData} options={barOptions} />
        </div>
      </div>
    </div>
  );
}
