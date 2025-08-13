# 🌦️ Weather-Based Outfit Recommender

A modern, responsive weather dashboard that provides real-time weather information and personalized outfit recommendations to help you dress perfectly for any weather condition.

![Weather App](https://img.shields.io/badge/React-19.1.1-blue) ![Tailwind](https://img.shields.io/badge/TailwindCSS-3.4.17-blue) ![Vite](https://img.shields.io/badge/Vite-7.1.2-purple)

## ✨ Features

### Core Features
- **🔍 City Search**: Enter any city name to get current weather information
- **🌡️ Weather Display**: Shows temperature, weather condition, humidity, and wind speed
- **👗 Smart Outfit Recommendations**: AI-powered suggestions based on weather conditions
- **📝 Search History**: Keeps track of your last 5 searched cities for quick access
- **🎨 Theme Toggle**: Switch between light and dark mode
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### Bonus Features
- **🌙 Dark/Light Theme**: Beautiful theme switching with smooth transitions
- **🔄 Offline Behavior**: Graceful fallback with mock data when API is unavailable
- **⚡ Error Handling**: User-friendly error messages and retry functionality
- **🎭 Smooth Animations**: Polished UI with CSS transitions and hover effects

## 🚀 Getting Started

### Prerequisites
- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone or download** the project to your local machine

2. **Navigate to the project directory**:
   ```bash
   cd weather-application
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

### Running the App Locally

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Open your browser** and navigate to:
   ```
   http://localhost:5173
   ```

3. **Start using the app**:
   - Enter a city name in the search box
   - View weather information and outfit recommendations
   - Toggle between light/dark themes
   - Check your search history

## 🔧 Configuration

### OpenWeatherMap API Setup (Optional)

For real weather data, you can configure the OpenWeatherMap API:

1. **Get a free API key** from [OpenWeatherMap](https://openweathermap.org/api)
2. **Open** `src/context/WeatherContext.jsx`
3. **Replace** the placeholder with your API key:
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```

**Note**: The app works with mock data by default, so API setup is optional for testing.

## 🛠️ Available Scripts

- **`npm run dev`** - Start development server
- **`npm run build`** - Build for production
- **`npm run preview`** - Preview production build
- **`npm run lint`** - Run ESLint for code quality

## 📱 How to Use

### 1. Search for Weather
- Type a city name in the search input
- Press Enter or click the search button
- Wait for the weather data to load

### 2. View Weather Information
- **Temperature** displayed in Celsius
- **Weather condition** with intuitive icons
- **Humidity** and **wind speed** details
- **Weather description** for more context

### 3. Get Outfit Recommendations
- Automatically generated based on:
  - Current temperature
  - Weather conditions (sunny, rainy, snowy, etc.)
- Color-coded categories:
  - **Essential** - Must-have clothing items
  - **Accessories** - Sunglasses, hats, scarves
  - **Protection** - Umbrellas, raincoats
  - **Footwear** - Appropriate shoes for conditions

### 4. Use Search History
- Quick access to your 5 most recent searches
- Click any city to search again instantly
- Automatically managed and updated

### 5. Toggle Theme
- Click the theme toggle button (top-right corner)
- Switch between light and dark modes
- Settings persist during your session

## 🎨 Design Features

- **Modern UI** with Tailwind CSS
- **Gradient backgrounds** and smooth transitions
- **Responsive layout** that works on all devices
- **Intuitive icons** and color-coded elements
- **Accessibility-focused** design with proper contrast
- **Loading states** and error handling
- **Hover effects** and interactive elements

## 🔧 Technical Stack

- **Frontend**: React 19.1.1 with JSX
- **Styling**: Tailwind CSS 3.4.17
- **Build Tool**: Vite 7.1.2
- **State Management**: React Context + useReducer
- **Weather API**: OpenWeatherMap (optional)
- **Code Quality**: ESLint with React plugins

## 📂 Project Structure

```
weather-application/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── SearchInput.jsx       # City search functionality
│   │   ├── WeatherDisplay.jsx    # Weather information display
│   │   ├── OutfitRecommendation.jsx # Smart outfit suggestions
│   │   ├── SearchHistory.jsx     # Recent searches list
│   │   ├── ThemeToggle.jsx       # Light/dark mode toggle
│   │   └── ErrorHandler.jsx      # Error handling component
│   ├── context/
│   │   └── WeatherContext.jsx    # Global state management
│   ├── App.jsx                   # Main application component
│   ├── App.css                   # Custom styles
│   ├── index.css                 # Tailwind imports
│   └── main.jsx                  # Application entry point
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🌟 Features in Detail

### Weather Recommendations Algorithm
The app provides intelligent outfit suggestions based on:
- **Temperature ranges**: Different clothing for hot, warm, cool, and cold weather
- **Weather conditions**: Rain gear for rainy days, warm clothes for snow
- **Practical advice**: Sunscreen for hot days, non-slip boots for snow
- **Safety tips**: Indoor recommendations during storms

### Error Handling
- **City not found**: Clear message with spelling suggestions
- **API failures**: Graceful fallback with retry options
- **Network issues**: Offline mode with mock data
- **Rate limits**: User-friendly explanations

### Responsive Design
- **Mobile-first** approach with touch-friendly interfaces
- **Tablet optimization** with proper spacing and layouts
- **Desktop enhancement** with hover effects and larger displays

## 🤝 Contributing

This is a demonstration project showcasing modern React development practices with:
- Component-based architecture
- State management with Context API
- Error boundaries and graceful error handling
- Responsive design principles
- API integration best practices

## 📄 License

This project is created for educational and demonstration purposes.

---

