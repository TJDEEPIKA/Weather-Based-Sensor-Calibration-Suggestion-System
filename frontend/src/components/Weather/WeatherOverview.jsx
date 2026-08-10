import React from 'react';
import { 
  FiThermometer, 
  FiDroplet, 
  FiWind, 
  FiCloudRain, 
  FiZap 
} from 'react-icons/fi';
import WeatherCard from './WeatherCard';

const WeatherOverview = ({ weather }) => {
  if (!weather) return null;

  const tempLevel = weather.temperature > 38 || weather.temperature < 5 ? 'HIGH' : weather.temperature > 32 ? 'MEDIUM' : 'LOW';
  const humLevel = weather.humidity > 80 ? 'HIGH' : weather.humidity > 60 ? 'MEDIUM' : 'LOW';
  const windLevel = weather.wind_speed > 30 ? 'HIGH' : weather.wind_speed > 15 ? 'MEDIUM' : 'LOW';
  const rainLevel = weather.rainfall > 7.5 ? 'HIGH' : weather.rainfall > 2.5 ? 'MEDIUM' : 'LOW';
  const stormLevel = weather.storm_status ? 'HIGH' : 'LOW';

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1.25rem',
      width: '100%'
    }}>
      <WeatherCard 
        title="Temperature"
        value={weather.temperature}
        unit="°C"
        description="Thermal variation baseline"
        icon={FiThermometer}
        status={weather.temperature > 32 ? 'ELEVATED' : 'NORMAL'}
        level={tempLevel}
      />
      <WeatherCard 
        title="Humidity"
        value={weather.humidity}
        unit="%"
        description="Relative moisture level"
        icon={FiDroplet}
        status={weather.humidity > 80 ? 'HIGH MOISTURE' : 'NORMAL'}
        level={humLevel}
      />
      <WeatherCard 
        title="Wind Speed"
        value={weather.wind_speed}
        unit="km/h"
        description="Perimeter fence vibration"
        icon={FiWind}
        status={weather.wind_speed > 30 ? 'HIGH GUSTS' : weather.wind_speed > 15 ? 'MODERATE' : 'NORMAL'}
        level={windLevel}
      />
      <WeatherCard 
        title="Rainfall"
        value={weather.rainfall}
        unit="mm"
        description="Surface acoustic impact"
        icon={FiCloudRain}
        status={weather.rainfall > 7.5 ? 'HEAVY RAIN' : weather.rainfall > 2.5 ? 'MODERATE' : 'CLEAR'}
        level={rainLevel}
      />
      <WeatherCard 
        title="Storm Status"
        value={weather.storm_status ? 'ACTIVE' : 'NO STORM'}
        description={weather.weather_description || 'Clear sky'}
        icon={FiZap}
        status={weather.storm_status ? 'CRITICAL STORM' : 'STABLE'}
        level={stormLevel}
      />
    </div>
  );
};

export default WeatherOverview;
