import React from 'react';
import { useWeather } from '../context/WeatherContext';

const ErrorHandler = () => {
  const { error, retryLastSearch, searchHistory } = useWeather();

  if (!error) return null;

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 transition-all duration-300">
        <div className="flex items-center mb-4">
          <svg className="w-6 h-6 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-lg font-semibold text-red-700 dark:text-red-400">
            Connection Error
          </h3>
        </div>
        
        <p className="text-red-600 dark:text-red-300 mb-4">
          {error}
        </p>
        
        

        {searchHistory.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={retryLastSearch}
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors duration-200"
            >
              🔄 Retry Last Search
            </button>
            <button
              onClick={() => window.location.reload()}
              className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors duration-200"
            >
              🔃 Refresh App
            </button>
          </div>
        )}

        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-blue-700 dark:text-blue-300 text-sm">
            💡 <strong>Tip:</strong> Check your internet connection or try searching for a different city.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ErrorHandler;
