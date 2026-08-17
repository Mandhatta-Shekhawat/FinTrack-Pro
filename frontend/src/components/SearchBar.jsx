import React from 'react';
import { FaSearch } from 'react-icons/fa';
import './SearchBar.css';

function SearchBar({ searchTerm, setSearchTerm }) {
    return (
        <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by description..."
                className="search-input"
            />
        </div>
    );
}

export default SearchBar;
