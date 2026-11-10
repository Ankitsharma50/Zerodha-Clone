import React, { useState } from 'react';
import axiosInstance from '../axiosInstance'; // Using your existing axios setup

const SearchBar = () => {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [isFocused, setIsFocused] = useState(false);

    const handleSearch = async (e) => {
        const value = e.target.value;
        setQuery(value);

        if (value.trim().length > 0) {
            try {
                const response = await axiosInstance.get(`/search?q=${value}`);
                setResults(response.data.data);
            } catch (error) {
                console.error("Search API error:", error);
            }
        } else {
            setResults([]);
        }
    };

    return (
        <div className="relative w-full max-w-lg mx-auto z-50">
            {/* Search Input */}
            <div className="flex items-center bg-white border border-gray-300 rounded px-3 py-2 shadow-sm focus-within:border-blue-500">
                <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M16.65 16.65A7.5 7.5 0 1116.65 1.5a7.5 7.5 0 010 15.15z" />
                </svg>
                <input
                    type="text"
                    className="w-full outline-none text-sm text-gray-700"
                    placeholder="Search eg: infy bse, nifty fut"
                    value={query}
                    onChange={handleSearch}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setTimeout(() => setIsFocused(false), 200)} // Delay hides dropdown so clicks register
                />
            </div>

            {/* Dropdown Results */}
            {isFocused && results.length > 0 && (
                <div className="absolute top-full left-0 w-full mt-1 bg-white border border-gray-200 rounded shadow-lg overflow-hidden">
                    {results.map((stock, index) => (
                        <div 
                            key={index} 
                            className="flex justify-between items-center px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer group"
                        >
                            <div>
                                <span className="block font-medium text-gray-800">{stock.symbol}</span>
                                <span className="block text-xs text-gray-500">{stock.name}</span>
                            </div>
                            
                            {/* Hover Actions (Buy/Sell) */}
                            <div className="hidden group-hover:flex space-x-2">
                                <button className="bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold py-1 px-3 rounded">
                                    B
                                </button>
                                <button className="bg-red-500 hover:bg-red-600 text-white text-xs font-bold py-1 px-3 rounded">
                                    S
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SearchBar;