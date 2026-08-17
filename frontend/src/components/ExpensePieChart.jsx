import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import './ExpensePieChart.css';

ChartJS.register(ArcElement, Tooltip, Legend);

function ExpensePieChart({ totalIncome, totalExpense }) {
    const hasData = totalIncome > 0 || totalExpense > 0;

    const data = {
        labels: ['Income', 'Expense'],
        datasets: [
            {
                label: 'Amount (₹)',
                data: hasData ? [totalIncome, totalExpense] : [1, 1],
                backgroundColor: ['#38ef7d', '#f45c43'],
                borderColor: ['#11998e', '#eb3349'],
                borderWidth: 1
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    boxWidth: 14,
                    padding: 16,
                    font: { size: 13 }
                }
            },
            tooltip: {
                enabled: hasData,
                callbacks: {
                    label: (context) => `${context.label}: ₹${context.raw.toLocaleString('en-IN')}`
                }
            }
        }
    };

    return (
        <div className="pie-chart-card">
            <h3 className="pie-chart-title">Income vs Expense</h3>
            <div className="pie-chart-wrapper">
                <Pie data={data} options={options} />
            </div>
            {!hasData && <p className="pie-chart-empty">Add a transaction to see your breakdown</p>}
        </div>
    );
}

export default ExpensePieChart;
