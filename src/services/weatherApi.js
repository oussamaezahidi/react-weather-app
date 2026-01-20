export const fetchWeather = async (city) => {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=e3a84eb2d1d42b51f71759e3cc514d4c`
  );

  if (!res.ok) {
    throw new Error("Error");
  }

  return await res.json();
};
