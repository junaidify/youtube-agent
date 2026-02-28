import { Chart, registerables } from 'chart.js';
import { chartData } from './data/trends.js';

Chart.register(...registerables);

const darkTheme = {
    color: '#a0a0b8',
    borderColor: 'rgba(255, 255, 255, 0.06)',
    gridColor: 'rgba(255, 255, 255, 0.04)',
    font: { family: "'Inter', sans-serif", size: 12 }
};

export function initCharts() {
    setTimeout(() => {
        createBarChart();
        createLineChart();
        createPieChart();
    }, 100);
}

function createBarChart() {
    const ctx = document.getElementById('barChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: chartData.bar.labels,
            datasets: [{
                label: 'Trend Score',
                data: chartData.bar.data,
                backgroundColor: chartData.bar.colors.map(c => c + '99'),
                borderColor: chartData.bar.colors,
                borderWidth: 1.5,
                borderRadius: 8,
                borderSkipped: false,
                barThickness: 40
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 1200, easing: 'easeOutQuart' },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1a1a2e',
                    titleColor: '#f0f0f5',
                    bodyColor: '#a0a0b8',
                    borderColor: 'rgba(108, 92, 231, 0.3)',
                    borderWidth: 1,
                    cornerRadius: 8,
                    padding: 12,
                    titleFont: { ...darkTheme.font, weight: '600' },
                    bodyFont: darkTheme.font
                }
            },
            scales: {
                x: {
                    ticks: { color: darkTheme.color, font: { ...darkTheme.font, size: 11 }, maxRotation: 15 },
                    grid: { display: false },
                    border: { color: darkTheme.borderColor }
                },
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { color: darkTheme.color, font: darkTheme.font, stepSize: 20 },
                    grid: { color: darkTheme.gridColor },
                    border: { display: false }
                }
            }
        }
    });
}

function createLineChart() {
    const ctx = document.getElementById('lineChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: chartData.line.labels,
            datasets: chartData.line.datasets.map(ds => ({
                label: ds.label,
                data: ds.data,
                borderColor: ds.color,
                backgroundColor: ds.color + '15',
                fill: true,
                tension: 0.4,
                pointRadius: 3,
                pointHoverRadius: 6,
                pointBackgroundColor: ds.color,
                pointBorderColor: '#0a0a0f',
                pointBorderWidth: 2,
                borderWidth: 2.5
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 1500, easing: 'easeOutQuart' },
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: darkTheme.color, font: darkTheme.font, padding: 16, usePointStyle: true, pointStyleWidth: 8 }
                },
                tooltip: {
                    backgroundColor: '#1a1a2e',
                    titleColor: '#f0f0f5',
                    bodyColor: '#a0a0b8',
                    borderColor: 'rgba(108, 92, 231, 0.3)',
                    borderWidth: 1,
                    cornerRadius: 8,
                    padding: 12
                }
            },
            scales: {
                x: {
                    ticks: { color: darkTheme.color, font: darkTheme.font },
                    grid: { display: false },
                    border: { color: darkTheme.borderColor }
                },
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { color: darkTheme.color, font: darkTheme.font, stepSize: 25 },
                    grid: { color: darkTheme.gridColor },
                    border: { display: false }
                }
            }
        }
    });
}

function createPieChart() {
    const ctx = document.getElementById('pieChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: chartData.pie.labels,
            datasets: [{
                data: chartData.pie.data,
                backgroundColor: chartData.pie.colors.map(c => c + 'CC'),
                borderColor: '#0a0a0f',
                borderWidth: 3,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 1200, easing: 'easeOutQuart', animateRotate: true },
            cutout: '55%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: { color: darkTheme.color, font: darkTheme.font, padding: 12, usePointStyle: true, pointStyleWidth: 8 }
                },
                tooltip: {
                    backgroundColor: '#1a1a2e',
                    titleColor: '#f0f0f5',
                    bodyColor: '#a0a0b8',
                    borderColor: 'rgba(108, 92, 231, 0.3)',
                    borderWidth: 1,
                    cornerRadius: 8,
                    padding: 12,
                    callbacks: {
                        label: function (context) {
                            return ` ${context.label}: ${context.parsed}%`;
                        }
                    }
                }
            }
        }
    });
}
