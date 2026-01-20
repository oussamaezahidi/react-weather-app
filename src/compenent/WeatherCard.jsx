import React from "react";

const WeatherCard = ({ data }) => {
  return (
    <div className="weather-card">
      <h2>{data.name}</h2>
      <p>{data.weather[0].description}</p>
      <h1>{Math.round(data.main.temp)}°C</h1>

      <div className="details">
        <span>Humidity: {data.main.humidity}%</span>
        <span>Wind: {data.wind.speed} km/h</span>
      </div>
    </div>
  );
};

export default WeatherCard;
