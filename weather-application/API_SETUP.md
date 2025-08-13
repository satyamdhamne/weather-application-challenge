# OpenWeatherMap API Setup

## Getting Your API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to "API Keys" in your profile
4. Copy your API key

## Setting Up the API Key

Replace `YOUR_API_KEY_HERE` in `src/context/WeatherContext.jsx` with your actual API key:

```javascript
const API_KEY = 'your_actual_api_key_here';
```

## API Features

- **Real-time weather data** for any city worldwide
- **Temperature** in Celsius
- **Weather conditions** (sunny, cloudy, rainy, snowy, stormy)
- **Humidity** percentage
- **Wind speed** in km/h
- **Weather description** (clear sky, light rain, etc.)

## Fallback Behavior

- If no API key is configured, the app will use mock data
- If the API is unavailable, error handling will display appropriate messages
- Invalid city names will show user-friendly error messages

## Rate Limits

- Free tier: 1,000 calls/day, 60 calls/minute
- No rate limit issues for normal usage of this app
