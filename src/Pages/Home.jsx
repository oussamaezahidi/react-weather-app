import React from "react";
import Header from "../compenent/Header";

const Home = ({ setCity, setShowWeather }) => {
  const cities = ["Paris", "London", "Casablanca", "Tokyo"];

  return (
    <div className="page">
      <Header setCity={setCity} setShowWeather={setShowWeather} />

      <div className="home-content">
        <h1>OussMeteo</h1>
        <p>Recherchez la météo de votre ville</p>

        <div className="cities">
          {cities.map((c) => (
            <button
              key={c}
              onClick={() => {
                setCity(c);
                setShowWeather(true);
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
