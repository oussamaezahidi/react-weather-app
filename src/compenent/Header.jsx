import React, { useState } from "react";

const Header = ({ setCity, setShowWeather }) => {
  const [value, setValue] = useState("");

  const handleSearch = () => {
    if (!value) return;
    setCity(value);
    setShowWeather(true);
  };

  return (
    <div className="header">
      <input
        type="text"
        placeholder="Entrer une ville..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
};

export default Header;
