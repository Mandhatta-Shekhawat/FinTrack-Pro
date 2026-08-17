import React, { useState } from 'react';
import { handleError } from '../utils';
import { CATEGORIES } from '../components/CategoryFilter';
import './ExpenseForm.css';

const FORM_CATEGORIES = CATEGORIES.filter((category) => category !== 'All');

const getToday = () => new Date().toISOString().split('T')[0];

const initialState = {
    text: '',
    amount: '',
    type: 'expense',
    category: 'Food',
    date: getToday()
};

function ExpenseForm({ addTransaction }) {
    const [expenseInfo, setExpenseInfo] = useState(initialState);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setExpenseInfo((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const validate = () => {
        const newErrors = {};
        if (!expenseInfo.text.trim()) {
            newErrors.text = 'Description is required';
        }
        if (!expenseInfo.amount || Number(expenseInfo.amount) <= 0) {
            newErrors.amount = 'Enter a valid amount greater than 0';
        }
        if (!expenseInfo.date) {
            newErrors.date = 'Date is required';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const addExpenses = (e) => {
        e.preventDefault();

        if (!validate()) {
            handleError('Please fix the highlighted fields');
            return;
        }

        addTransaction({
            ...expenseInfo,
            amount: Math.abs(Number(expenseInfo.amount))
        });

        setExpenseInfo({ ...initialState, date: getToday() });
    };

    return (
        <div className="expense-form-card">
            <h3 className="expense-form-title">Add Transaction</h3>
            <form onSubmit={addExpenses} className="expense-form" noValidate>
                <div className="form-field">
                    <label htmlFor="text">Description</label>
                    <input
                        onChange={handleChange}
                        type="text"
                        name="text"
                        id="text"
                        placeholder="e.g. Grocery shopping"
                        value={expenseInfo.text}
                        className={errors.text ? 'input-error' : ''}
                    />
                    {errors.text && <span className="field-error">{errors.text}</span>}
                </div>

                <div className="form-row">
                    <div className="form-field">
                        <label htmlFor="type">Transaction Type</label>
                        <select
                            onChange={handleChange}
                            name="type"
                            id="type"
                            value={expenseInfo.type}
                        >
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>
                    </div>

                    <div className="form-field">
                        <label htmlFor="amount">Amount (₹)</label>
                        <input
                            onChange={handleChange}
                            type="number"
                            name="amount"
                            id="amount"
                            min="0"
                            step="0.01"
                            placeholder="0.00"
                            value={expenseInfo.amount}
                            className={errors.amount ? 'input-error' : ''}
                        />
                        {errors.amount && <span className="field-error">{errors.amount}</span>}
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-field">
                        <label htmlFor="category">Category</label>
                        <select
                            onChange={handleChange}
                            name="category"
                            id="category"
                            value={expenseInfo.category}
                        >
                            {FORM_CATEGORIES.map((category) => (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-field">
                        <label htmlFor="date">Date</label>
                        <input
                            onChange={handleChange}
                            type="date"
                            name="date"
                            id="date"
                            value={expenseInfo.date}
                            className={errors.date ? 'input-error' : ''}
                        />
                        {errors.date && <span className="field-error">{errors.date}</span>}
                    </div>
                </div>

                <button type="submit" className="expense-form-submit">Add Transaction</button>
            </form>
        </div>
    );
}

export default ExpenseForm;
