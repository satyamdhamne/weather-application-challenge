import React from 'react';
import { useWeather } from '../context/WeatherContext';

const SearchHistory = () => {
  const { searchHistory, fetchWeather, loading } = useWeather();

  if (searchHistory.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3 text-center">
        Recent Searches
      </h3>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 transition-all duration-300">
        <div className="space-y-2">
          {searchHistory.map((city, index) => (
            <button
              key={index}
              onClick={() => fetchWeather(city)}
              disabled={loading}
              className="w-full text-left px-3 py-2 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              <div className="flex items-center justify-between">
                <span className="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                  {city}
                </span>
                <svg 
                  className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors duration-200" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          ))}
        </div>
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            Click on any city to search again
          </p>
        </div>
      </div>
    </div>
  );
};

export default SearchHistory;
