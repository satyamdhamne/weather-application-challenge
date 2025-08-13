import React from 'react';
import { useWeather } from '../context/WeatherContext';

const OutfitRecommendation = () => {
  const { currentWeather } = useWeather();

  const getOutfitRecommendation = (weather) => {
    if (!weather) return null;

    const { temperature, condition } = weather;
    let recommendations = [];

    // Temperature-based recommendations
    if (temperature <= 0) {
      recommendations.push({
        icon: '🧥',
        text: 'Heavy winter coat recommended',
        category: 'Essential'
      });
      recommendations.push({
        icon: '🧤',
        text: 'Gloves and warm accessories',
        category: 'Accessories'
      });
    } else if (temperature <= 10) {
      recommendations.push({
        icon: '🧥',
        text: 'Jacket or warm sweater',
        category: 'Essential'
      });
      recommendations.push({
        icon: '🧣',
        text: 'Scarf for extra warmth',
        category: 'Accessories'
      });
    } else if (temperature <= 20) {
      recommendations.push({
        icon: '👕',
        text: 'Light sweater or long sleeves',
        category: 'Essential'
      });
      recommendations.push({
        icon: '👖',
        text: 'Comfortable pants',
        category: 'Bottom'
      });
    } else if (temperature <= 30) {
      recommendations.push({
        icon: '👕',
        text: 'T-shirt or light clothing',
        category: 'Essential'
      });
      recommendations.push({
        icon: '🩳',
        text: 'Shorts or light pants',
        category: 'Bottom'
      });
    } else {
      recommendations.push({
        icon: '🩱',
        text: 'Light, breathable clothing',
        category: 'Essential'
      });
      recommendations.push({
        icon: '🧴',
        text: 'Sunscreen is a must!',
        category: 'Protection'
      });
    }

    // Condition-based recommendations
    switch (condition) {
      case 'rainy':
        recommendations.push({
          icon: '☂️',
          text: 'Umbrella or raincoat',
          category: 'Protection'
        });
        recommendations.push({
          icon: '👢',
          text: 'Waterproof shoes',
          category: 'Footwear'
        });
        break;
      case 'sunny':
        recommendations.push({
          icon: '🕶️',
          text: 'Sunglasses recommended',
          category: 'Accessories'
        });
        recommendations.push({
          icon: '🧢',
          text: 'Hat for sun protection',
          category: 'Accessories'
        });
        break;
      case 'snowy':
        recommendations.push({
          icon: '🥾',
          text: 'Warm, non-slip boots',
          category: 'Footwear'
        });
        recommendations.push({
          icon: '🧥',
          text: 'Waterproof winter jacket',
          category: 'Essential'
        });
        break;
      case 'stormy':
        recommendations.push({
          icon: '🏠',
          text: 'Stay indoors if possible',
          category: 'Safety'
        });
        recommendations.push({
          icon: '📱',
          text: 'Check weather updates',
          category: 'Safety'
        });
        break;
      case 'cloudy':
        recommendations.push({
          icon: '🧥',
          text: 'Light jacket just in case',
          category: 'Essential'
        });
        break;
    }

    return recommendations;
  };

  const recommendations = getOutfitRecommendation(currentWeather);

  if (!recommendations || recommendations.length === 0) {
    return null;
  }

  const getCategoryColor = (category) => {
    const colorMap = {
      'Essential': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
      'Accessories': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
      'Protection': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
      'Footwear': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      'Bottom': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
      'Safety': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300'
    };
    return colorMap[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
  };

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 text-center">
        👗 Outfit Recommendations
      </h3>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-all duration-300">
        <div className="space-y-3">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200"
            >
              <div className="flex items-center">
                <span className="text-2xl mr-3">{rec.icon}</span>
                <span className="text-gray-700 dark:text-gray-300">{rec.text}</span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(rec.category)}`}>
                {rec.category}
              </span>
            </div>
          ))}
        </div>
        
        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-300 text-center">
            💡 These recommendations are based on current weather conditions in {currentWeather.city}
          </p>
        </div>
      </div>
    </div>
  );
};

export default OutfitRecommendation;
