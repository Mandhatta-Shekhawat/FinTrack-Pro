import React from 'react';
import * as XLSX from 'xlsx';
import { FaFileExcel } from 'react-icons/fa';
import { handleError, handleSuccess } from '../utils';
import './ExportExcel.css';

function ExportExcel({ expenses }) {
    const exportToExcel = () => {
        if (!expenses || expenses.length === 0) {
            handleError('No transactions to export');
            return;
        }

        const rows = expenses.map((expense) => ({
            Date: expense.date
                ? new Date(expense.date).toLocaleDateString('en-IN')
                : new Date(expense.createdAt).toLocaleDateString('en-IN'),
            Description: expense.text,
            Category: expense.category || 'Other',
            Type: expense.type === 'income' ? 'Income' : 'Expense',
            Amount: expense.amount
        }));

        const worksheet = XLSX.utils.json_to_sheet(rows, {
            header: ['Date', 'Description', 'Category', 'Type', 'Amount']
        });
        worksheet['!cols'] = [
            { wch: 12 },
            { wch: 28 },
            { wch: 16 },
            { wch: 10 },
            { wch: 12 }
        ];

        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Transactions');
        XLSX.writeFile(workbook, 'FinTrack_Pro_Transactions.xlsx');
        handleSuccess('Transactions exported successfully');
    };

    return (
        <button type="button" className="export-excel-btn" onClick={exportToExcel}>
            <FaFileExcel />
            <span>Export to Excel</span>
        </button>
    );
}

export default ExportExcel;
