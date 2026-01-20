import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Home from "./Pages/Home";
import Weather from "./Pages/Weather";
import "./style/App.css";

function App() {
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const handleShowWeather = (show) => {
    if (show) navigate("/weather");
    else navigate("/");
  };

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home setCity={setCity} setShowWeather={handleShowWeather} />} />
        <Route path="/weather" element={<Weather city={city} setCity={setCity} setShowWeather={handleShowWeather} />} />
      </Routes>
    </div>
  );
}

export default App;

