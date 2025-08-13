import React, { createContext, useContext, useReducer } from 'react';

const WeatherContext = createContext();

const initialState = {
  currentWeather: null,
  searchHistory: [],
  loading: false,
  error: null,
  theme: 'light'
};

const weatherReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload, error: null };
    
    case 'SET_WEATHER':
      return { 
        ...state, 
        currentWeather: action.payload, 
        loading: false, 
        error: null 
      };
    
    case 'SET_ERROR':
      return { 
        ...state, 
        error: action.payload, 
        loading: false, 
        currentWeather: null 
      };
    
    case 'ADD_TO_HISTORY': {
      const newHistory = [action.payload, ...state.searchHistory.filter(city => city !== action.payload)].slice(0, 5);
      return { ...state, searchHistory: newHistory };
    }
    
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    
    default:
      return state;
  }
};

export const WeatherProvider = ({ children }) => {
  const [state, dispatch] = useReducer(weatherReducer, initialState);

  const fetchWeather = async (city) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      // OpenWeatherMap API configuration
      const API_KEY = 'YOUR_API_KEY_HERE'; // You need to get this from openweathermap.org
      const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
      
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
        } else if (response.status === 401) {
          throw new Error('Invalid API key. Please check your OpenWeatherMap API configuration.');
        } else if (response.status === 429) {
          throw new Error('API rate limit exceeded. Please try again later.');
        } else {
          throw new Error(`Weather service error (${response.status}). Please try again later.`);
        }
      }
      
      const data = await response.json();
      
      // Map OpenWeatherMap Data
      const getConditionFromCode = (weatherCode, weatherMain) => {
        const codeRanges = {
          thunderstorm: [200, 299],
          drizzle: [300, 399],
          rain: [500, 599],
          snow: [600, 699],
          atmosphere: [700, 799], 
          clear: [800, 800],
          clouds: [801, 899]
        };
        
        if (weatherCode >= codeRanges.thunderstorm[0] && weatherCode <= codeRanges.thunderstorm[1]) {
          return 'stormy';
        } else if (weatherCode >= codeRanges.drizzle[0] && weatherCode <= codeRanges.rain[1]) {
          return 'rainy';
        } else if (weatherCode >= codeRanges.snow[0] && weatherCode <= codeRanges.snow[1]) {
          return 'snowy';
        } else if (weatherCode >= codeRanges.atmosphere[0] && weatherCode <= codeRanges.atmosphere[1]) {
          return 'cloudy';
        } else if (weatherCode === codeRanges.clear[0]) {
          return 'sunny';
        } else if (weatherCode >= codeRanges.clouds[0] && weatherCode <= codeRanges.clouds[1]) {
          return 'cloudy';
        }
        return 'sunny'; 
      };
      
      const weatherData = {
        city: data.name,
        temperature: Math.round(data.main.temp),
        condition: getConditionFromCode(data.weather[0].id, data.weather[0].main),
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6), 
        description: data.weather[0].description
      };

      dispatch({ type: 'SET_WEATHER', payload: weatherData });
      dispatch({ type: 'ADD_TO_HISTORY', payload: city });
    } catch (error) {
      if (error.message.includes('YOUR_API_KEY_HERE') || error.name === 'TypeError') {
        console.warn('OpenWeatherMap API not configured, using mock data');
        
        // Mock weather data 
        const mockWeatherData = {
          city: city,
          temperature: Math.floor(Math.random() * 40) - 10,
          condition: ['sunny', 'cloudy', 'rainy', 'snowy', 'stormy'][Math.floor(Math.random() * 5)],
          humidity: Math.floor(Math.random() * 100),
          windSpeed: Math.floor(Math.random() * 30),
          description: ['Clear sky', 'Partly cloudy', 'Light rain', 'Heavy snow', 'Thunderstorm'][Math.floor(Math.random() * 5)]
        };

        dispatch({ type: 'SET_WEATHER', payload: mockWeatherData });
        dispatch({ type: 'ADD_TO_HISTORY', payload: city });
      } else {
        dispatch({ type: 'SET_ERROR', payload: error.message });
      }
    }
  };

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_THEME' });
  };

  const retryLastSearch = () => {
    if (state.searchHistory.length > 0) {
      fetchWeather(state.searchHistory[0]);
    }
  };

  return (
    <WeatherContext.Provider value={{
      ...state,
      fetchWeather,
      toggleTheme,
      retryLastSearch
    }}>
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = () => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }
  return context;
};
