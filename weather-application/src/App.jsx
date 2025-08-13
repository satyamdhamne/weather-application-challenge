import React, { useEffect } from 'react';
import { WeatherProvider, useWeather } from './context/WeatherContext';
import SearchInput from './components/SearchInput';
import WeatherDisplay from './components/WeatherDisplay';
import OutfitRecommendation from './components/OutfitRecommendation';
import SearchHistory from './components/SearchHistory';
import ThemeToggle from './components/ThemeToggle';
import ErrorHandler from './components/ErrorHandler';
import './App.css';

const AppContent = () => {
  const { theme } = useWeather();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-all duration-500">
      <ThemeToggle />
      
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="mb-4">
            <span className="text-6xl">🌦️</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Weather Outfit Guide
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Get real-time weather information and personalized outfit recommendations 
            to dress perfectly for any weather condition.
          </p>
        </header>

        <main className="space-y-8">
          <SearchInput />
          <WeatherDisplay />
          <OutfitRecommendation />
          <ErrorHandler />
          <SearchHistory />
        </main>

        <footer className="text-center mt-16 pb-8">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Made with ❤️ using React & Tailwind CSS
          </p>
          <p className="text-gray-400 dark:text-gray-500 text-xs mt-2">
            Weather data is simulated for demonstration purposes
          </p>
        </footer>
      </div>
    </div>
  );
};

function App() {
  return (
    <WeatherProvider>
      <AppContent />
    </WeatherProvider>
  );
}

export default App;
