import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const PALETTE = [
  '#660810', '#8b1a2a', '#a83248', '#c45a6a',
  '#7c3aed', '#5b21b6', '#d97706', '#b45309',
  '#0f766e', '#0e7490',
];

const GenreDistributionChart = ({ data }) => {
  const chartData = {
    labels: data.map(d => d.category),
    datasets: [{
      data: data.map(d => d.count),
      backgroundColor: PALETTE.slice(0, data.length),
      borderColor: 'transparent',
      hoverOffset: 8,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: 'rgba(241,235,235,0.7)',
          font: { size: 12 },
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 8,
        },
      },
      tooltip: {
        backgroundColor: '#1a0505',
        titleColor: '#f1ebeb',
        bodyColor: 'rgba(241,235,235,0.7)',
        borderColor: 'rgba(102,8,16,0.4)',
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: ctx => ` ${ctx.parsed} books`,
        },
      },
    },
  };

  return <Doughnut data={chartData} options={options} />;
};

export default GenreDistributionChart;
