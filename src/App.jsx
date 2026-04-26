import React, { useState } from 'react';
import axios from 'axios';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const apiKey = '95a75f067c9a88ee518a0352119fe4ce';
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=CityName&units=metric&appid=95a75f067c9a88ee518a0352119fe4ce`;

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.get(apiUrl)
      .then((response) => {
        setWeather(response.data);
        setError(null);
      })
      .catch((error) => {
        setError(error.message);
        setWeather(null);
      });
  };

  return (
    <div>
      <h1>Weather App</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button type="submit">Get Weather</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {weather && (
        <div>
          <h2>{weather.name}</h2>
          <p>Temperature: {weather.main?.temp}°C</p>
          <p>Humidity: {weather.main?.humidity}%</p>
          <p>Weather: {weather.weather?.[0]?.description}</p>
        </div>
      )}
    </div>
  );
};
export default Weather;