import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../compenent/Header";
import WeatherCard from "../compenent/WeatherCard";
import Loader from "../compenent/Loader";
import ErrorMessage from "../compenent/ErrorMessage";
import { fetchWeather } from "../services/weatherApi";

const Weather = ({ city, setCity, setShowWeather }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!city) {
      navigate("/");
      return;
    }

    setLoading(true);
    setError("");

    fetchWeather(city)
      .then((data) => setWeather(data))
      .catch(() => setError("Ville introuvable"))
      .finally(() => setLoading(false));
  }, [city, navigate]);

  return (
    <div className="page">
      <Header setCity={setCity} setShowWeather={setShowWeather} />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {weather && <WeatherCard data={weather} />}
    </div>
  );
};

export default Weather;
