import React from 'react';
import './CategoryFilter.css';

export const CATEGORIES = [
    'All',
    'Food',
    'Shopping',
    'Travel',
    'Bills',
    'Salary',
    'Entertainment',
    'Healthcare',
    'Education',
    'Other'
];

function CategoryFilter({ selectedCategory, setSelectedCategory }) {
    return (
        <div className="category-filter">
            <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="category-select"
            >
                {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                        {category}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default CategoryFilter;
