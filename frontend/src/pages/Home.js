import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt, FaWallet } from 'react-icons/fa';
import { APIUrl, handleError, handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';
import ExpenseTable from './ExpenseTable';
import ExpenseForm from './ExpenseForm';
import DashboardCards from '../components/DashboardCards';
import ExpensePieChart from '../components/ExpensePieChart';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import ExportExcel from '../components/ExportExcel';
import './Home.css';

function Home() {
    const [loggedInUser, setLoggedInUser] = useState('');
    const [expenses, setExpenses] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const navigate = useNavigate();

    useEffect(() => {
        setLoggedInUser(localStorage.getItem('loggedInUser'))
    }, [])

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');
        handleSuccess('User Loggedout');
        setTimeout(() => {
            navigate('/login');
        }, 1000)
    }

    const { totalIncome, totalExpense, totalBalance } = useMemo(() => {
        const income = expenses
            .filter((item) => item.type === 'income')
            .reduce((acc, item) => acc + Number(item.amount || 0), 0);
        const expense = expenses
            .filter((item) => item.type !== 'income')
            .reduce((acc, item) => acc + Number(item.amount || 0), 0);
        return {
            totalIncome: income,
            totalExpense: expense,
            totalBalance: income - expense
        };
    }, [expenses]);

    const filteredExpenses = useMemo(() => {
        return expenses.filter((expense) => {
            const matchesSearch = expense.text
                ?.toLowerCase()
                .includes(searchTerm.toLowerCase());
            const matchesCategory =
                selectedCategory === 'All' || expense.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [expenses, searchTerm, selectedCategory]);

    const deleteExpens = async (id) => {
        try {
            const url = `${APIUrl}/expenses/${id}`;
            const headers = {
                headers: {
                    'Authorization': localStorage.getItem('token')
                },
                method: "DELETE"
            }
            const response = await fetch(url, headers);
            if (response.status === 403) {
                localStorage.removeItem('token');
                navigate('/login');
                return
            }
            const result = await response.json();
            handleSuccess(result?.message)
            setExpenses(result.data);
        } catch (err) {
            handleError(err);
        }
    }

    const fetchExpenses = async () => {
        try {
            const url = `${APIUrl}/expenses`;
            const headers = {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            }
            const response = await fetch(url, headers);
            if (response.status === 403) {
                localStorage.removeItem('token');
                navigate('/login');
                return
            }
            const result = await response.json();
            setExpenses(result.data);
        } catch (err) {
            handleError(err);
        }
    }

    const addTransaction = async (data) => {
        try {
            const url = `${APIUrl}/expenses`;
            const headers = {
                headers: {
                    'Authorization': localStorage.getItem('token'),
                    'Content-Type': 'application/json'
                },
                method: "POST",
                body: JSON.stringify(data)
            }
            const response = await fetch(url, headers);
            if (response.status === 403) {
                localStorage.removeItem('token');
                navigate('/login');
                return
            }
            const result = await response.json();
            handleSuccess(result?.message)
            setExpenses(result.data);
        } catch (err) {
            handleError(err);
        }
    }

    useEffect(() => {
        fetchExpenses()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <div className="dashboard-page">
            <header className="dashboard-header">
                <div className="dashboard-header-brand">
                    <FaWallet className="brand-icon" />
                    <h1>FinTrack Pro</h1>
                </div>
                <div className="dashboard-header-user">
                    <span className="welcome-text">Welcome, {loggedInUser}</span>
                    <button className="logout-button" onClick={handleLogout}>
                        <FaSignOutAlt />
                        <span>Logout</span>
                    </button>
                </div>
            </header>

            <main className="dashboard-main">
                <DashboardCards
                    totalBalance={totalBalance}
                    totalIncome={totalIncome}
                    totalExpense={totalExpense}
                    totalTransactions={expenses.length}
                />

                <div className="dashboard-content-grid">
                    <ExpenseForm addTransaction={addTransaction} />
                    <ExpensePieChart totalIncome={totalIncome} totalExpense={totalExpense} />
                </div>

                <div className="dashboard-toolbar">
                    <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                    <CategoryFilter
                        selectedCategory={selectedCategory}
                        setSelectedCategory={setSelectedCategory}
                    />
                    <ExportExcel expenses={filteredExpenses} />
                </div>

                <ExpenseTable
                    expenses={filteredExpenses}
                    deleteExpens={deleteExpens}
                />
            </main>

            <ToastContainer />
        </div>
    )
}

export default Home
