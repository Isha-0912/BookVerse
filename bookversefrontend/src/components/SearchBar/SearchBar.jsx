import React from "react";
import "./SearchBar.css";

function SearchBar({ searchTerm, setSearchTerm, handleSearch }) {

    return (

        <div className="search-bar">

            <input
                type="text"
                placeholder="Search books, authors..."
                value={searchTerm}
                onChange={(e)=>setSearchTerm(e.target.value)}
            />

            <button onClick={handleSearch}>
                Search
            </button>

        </div>

    );
}

export default SearchBar;