import React from 'react';
import { FaTrashAlt, FaInbox } from 'react-icons/fa';
import './ExpenseTable.css';

const formatDate = (expense) => {
    const rawDate = expense.date || expense.createdAt;
    if (!rawDate) return '-';
    return new Date(rawDate).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
};

const ExpenseTable = ({ expenses, deleteExpens }) => {
    if (!expenses || expenses.length === 0) {
        return (
            <div className="expense-table-card">
                <div className="empty-state">
                    <FaInbox className="empty-icon" />
                    <p>No transactions found</p>
                    <span>Try adjusting your search or filter, or add a new transaction above.</span>
                </div>
            </div>
        );
    }

    return (
        <div className="expense-table-card">
            <div className="table-scroll">
                <table className="expense-table">
                    <thead>
                        <tr>
                            <th>Description</th>
                            <th>Category</th>
                            <th>Type</th>
                            <th>Amount</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {expenses.map((expense) => (
                            <tr key={expense._id} className="expense-row">
                                <td className="expense-description">{expense.text}</td>
                                <td>
                                    <span className="category-badge">{expense.category || 'Other'}</span>
                                </td>
                                <td>
                                    <span
                                        className={`type-badge ${
                                            expense.type === 'income' ? 'badge-income' : 'badge-expense'
                                        }`}
                                    >
                                        {expense.type === 'income' ? 'Income' : 'Expense'}
                                    </span>
                                </td>
                                <td
                                    className={`expense-amount ${
                                        expense.type === 'income' ? 'text-income' : 'text-expense'
                                    }`}
                                >
                                    {expense.type === 'income' ? '+' : '-'}₹{Number(expense.amount).toLocaleString('en-IN')}
                                </td>
                                <td className="expense-date">{formatDate(expense)}</td>
                                <td>
                                    <button
                                        className="delete-icon-button"
                                        onClick={() => deleteExpens(expense._id)}
                                        aria-label="Delete transaction"
                                    >
                                        <FaTrashAlt />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ExpenseTable;
