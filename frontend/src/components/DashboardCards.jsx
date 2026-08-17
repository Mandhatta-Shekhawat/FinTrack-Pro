import React from 'react';
import { FaWallet, FaArrowUp, FaArrowDown, FaExchangeAlt } from 'react-icons/fa';
import './DashboardCards.css';

function DashboardCards({ totalBalance, totalIncome, totalExpense, totalTransactions }) {
    const cards = [
        {
            id: 'balance',
            label: 'Total Balance',
            value: totalBalance,
            icon: <FaWallet />,
            className: 'card-balance',
            isCurrency: true
        },
        {
            id: 'income',
            label: 'Total Income',
            value: totalIncome,
            icon: <FaArrowUp />,
            className: 'card-income',
            isCurrency: true
        },
        {
            id: 'expense',
            label: 'Total Expense',
            value: totalExpense,
            icon: <FaArrowDown />,
            className: 'card-expense',
            isCurrency: true
        },
        {
            id: 'transactions',
            label: 'Total Transactions',
            value: totalTransactions,
            icon: <FaExchangeAlt />,
            className: 'card-transactions',
            isCurrency: false
        }
    ];

    return (
        <div className="dashboard-cards">
            {cards.map((card) => (
                <div key={card.id} className={`dashboard-card ${card.className}`}>
                    <div className="card-icon">{card.icon}</div>
                    <div className="card-content">
                        <p className="card-label">{card.label}</p>
                        <h2 className="card-value">
                            {card.isCurrency ? `₹${Number(card.value || 0).toLocaleString('en-IN')}` : card.value}
                        </h2>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default DashboardCards;
