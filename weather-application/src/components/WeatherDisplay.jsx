import React from 'react';
import { useWeather } from '../context/WeatherContext';

const WeatherDisplay = () => {
  const { currentWeather, loading, error } = useWeather();

  const getWeatherIcon = (condition) => {
    const iconMap = {
      sunny: '☀️',
      cloudy: '☁️',
      rainy: '🌧️',
      snowy: '❄️',
      stormy: '⛈️'
    };
    return iconMap[condition] || '🌤️';
  };

  const getTemperatureColor = (temp) => {
    if (temp <= 0) return 'text-blue-600';
    if (temp <= 15) return 'text-blue-400';
    if (temp <= 25) return 'text-green-500';
    return 'text-red-500';
  };

  if (loading) {
    return (
      <div className="w-full max-w-md mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-all duration-300">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded mb-4"></div>
          <div className="h-16 bg-gray-300 dark:bg-gray-600 rounded mb-4"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-md mx-auto bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 transition-all duration-300">
        <div className="flex items-center mb-3">
          <svg className="w-6 h-6 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-lg font-semibold text-red-700 dark:text-red-400">Error</h3>
        </div>
        <p className="text-red-600 dark:text-red-300 mb-4">{error}</p>
      </div>
    );
  }

  if (!currentWeather) {
    return (
      <div className="w-full max-w-md mx-auto bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center transition-all duration-300">
        <div className="text-6xl mb-4">🌍</div>
        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Welcome to Weather App
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          Enter a city name to get weather information and outfit recommendations!
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-all duration-300 transform hover:scale-105">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          {currentWeather.city}
        </h2>
        <div className="text-6xl mb-4">{getWeatherIcon(currentWeather.condition)}</div>
        <div className={`text-4xl font-bold mb-2 ${getTemperatureColor(currentWeather.temperature)}`}>
          {currentWeather.temperature}°C
        </div>
        <p className="text-lg text-gray-600 dark:text-gray-300 capitalize">
          {currentWeather.description}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-blue-600 dark:text-blue-400">💨</span>
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">Wind</p>
              <p className="font-semibold text-blue-600 dark:text-blue-400">
                {currentWeather.windSpeed} km/h
              </p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-green-600 dark:text-green-400">💧</span>
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">Humidity</p>
              <p className="font-semibold text-green-600 dark:text-green-400">
                {currentWeather.humidity}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;
