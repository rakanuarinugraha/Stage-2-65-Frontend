import { useState, useEffect } from "react";
import { fetchWeather } from "./api/weather";
import "./App.css";

function App() {
    const [city, setCity] = useState("");
    const [debouncedCity, setDebouncedCity] = useState("");
    const [weather, setWeather] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Debouncing: tunggu 500ms setelah user berhenti mengetik
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedCity(city);
        }, 500);

        return () => clearTimeout(timer);
    }, [city]);

    // Fetch data cuaca ketika debouncedCity berubah
    useEffect(() => {
        if (!debouncedCity) {
            setWeather(null);
            setError("");
            return;
        }

        const getWeather = async () => {
            setLoading(true);
            setError("");
            try {
                const data = await fetchWeather(debouncedCity);
                setWeather(data);
            } catch (err: any) {
                setError(err.message);
                setWeather(null);
            } finally {
                setLoading(false);
            }
        };

        getWeather();
    }, [debouncedCity]);

    return (
        <div className="container">
            <h1>Weather App</h1>

            {/* Controlled Form */}
            <input
                type="text"
                placeholder="Masukkan nama kota..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />

            {/* Loading State */}
            {loading && <p>Loading...</p>}

            {/* Error State */}
            {error && <p className="error">{error}</p>}

            {/* Hasil Cuaca */}
            {weather && !loading && (
                <div className="weather-card">
                    <h2>{weather.name}, {weather.sys.country}</h2>
                    <p>🌡️ Suhu: {weather.main.temp}°C</p>
                    <p>☁️ Cuaca: {weather.weather[0].description}</p>
                    <p>💧 Kelembaban: {weather.main.humidity}%</p>
                    <p>💨 Angin: {weather.wind.speed} m/s</p>
                </div>
            )}
        </div>
    );
}

export default App;