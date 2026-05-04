import React, { useRef } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  PointElement, LineElement, Filler, Tooltip, Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const UserGrowthChart = ({ data }) => {
  const chartRef = useRef(null);

  const getGradient = (ctx, chartArea) => {
    const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
    gradient.addColorStop(0, 'rgba(102,8,16,0.5)');
    gradient.addColorStop(1, 'rgba(102,8,16,0)');
    return gradient;
  };

  const chartData = {
    labels: data.map(d => d.month),
    datasets: [{
      label: 'New Users',
      data: data.map(d => d.count),
      borderColor: '#660810',
      borderWidth: 2.5,
      pointBackgroundColor: '#660810',
      pointBorderColor: '#f1ebeb',
      pointBorderWidth: 1.5,
      pointRadius: 4,
      pointHoverRadius: 6,
      tension: 0.4,
      fill: true,
      backgroundColor: (context) => {
        const chart = context.chart;
        const { ctx, chartArea } = chart;
        if (!chartArea) return 'transparent';
        return getGradient(ctx, chartArea);
      },
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1a0505',
        titleColor: '#f1ebeb',
        bodyColor: 'rgba(241,235,235,0.7)',
        borderColor: 'rgba(102,8,16,0.4)',
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: ctx => ` ${ctx.parsed.y} new users`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: 'rgba(241,235,235,0.4)', font: { size: 11 } },
        border: { color: 'transparent' },
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: 'rgba(241,235,235,0.4)', font: { size: 11 }, stepSize: 1 },
        border: { color: 'transparent' },
        beginAtZero: true,
      },
    },
  };

  return <Line ref={chartRef} data={chartData} options={options} />;
};

export default UserGrowthChart;
