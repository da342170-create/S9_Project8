import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../components/styles.css";

const Temperature = () => {
  const [temp, setTemp] = useState(null);
  const [city, setCity] = useState("srinagar");
  const [population, setPopulation] = useState(null);
  const [error, setError] = useState("");

  const fetchTemperature = () => {
    setError("");
    setTemp(null);
    setPopulation(null);

    axios
      .get("https://geocoding-api.open-meteo.com/v1/search", {
        params: { name: city, count: 1 }
      })
      .then(res => {
        if (!res.data.results) {
          setError("City not found");
          return;
        }

        const { latitude, longitude, population } = res.data.results[0];
        setPopulation(population);

        return axios.get("https://api.open-meteo.com/v1/forecast", {
          params: {
            latitude,
            longitude,
            current_weather: true
          }
        });
      })
      .then(res => {
        if (res) {
          setTemp(res.data.current_weather.temperature);
        }
      })
      .catch(() => setError("Error fetching data"));
  };

  // Load default city on page load
  useEffect(() => {
    fetchTemperature();
  }, []);

  return (
    <div>
      <div className="head">
        <Link to="/">Main Page</Link>
        <Link to="/temperature">Weather Page</Link>
        <br />
        <h3>Welcome</h3>
      </div>

      <br />

      {/* 🔍 City Input */}
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={fetchTemperature}>Get Info</button>

      <br /><br />

      {error && <h3>{error}</h3>}

      {temp !== null && (
        <>
          <h1>Temperature in {city} is {temp} °C</h1>
          {population && (
            <h2>Population: {population.toLocaleString()}</h2>
          )}
        </>
      )}
    </div>
  );
};

export default Temperature;
