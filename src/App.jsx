import { useState } from 'react'
import './App.css'

function App() {
  // Стан для назви міста, даних про погоду та помилок
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')

  const API_KEY = '4bfea19086ab6e9e4e0d308219f0bc8c'

  // Функція для отримання даних з API
  const fetchWeather = async () => {
    if (!city) return;
    setError(''); 
    
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ua`);
      
      if (!response.ok) throw new Error('Місто не знайдено або ключ ще не активувався');
      
      const data = await response.json();
      setWeather(data); 
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  }

  return (
    <div className="app-container">
      <div className="weather-card">
        <h1>Погода</h1>
        
        <div className="search-box">
          <input 
            type="text" 
            placeholder="Введіть місто (напр. Київ)" 
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={fetchWeather}>Пошук</button>
        </div>

        {/* Відображення повідомлення про помилку */}
        {error && <p className="error">{error}</p>}

        {/* Відображення результатів пошуку */}
        {weather && (
          <div className="weather-info">
            <h2>{weather.name}</h2>
            
            <img 
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
              alt={weather.weather[0].description} 
              className="weather-icon"
            />
            
            <div className="temperature">{Math.round(weather.main.temp)}°C</div>
            <p className="description">{weather.weather[0].description}</p>
            
            <div className="details">
              <div className="detail-item">
                <span>Вологість</span>
                {weather.main.humidity}%
              </div>
              <div className="detail-item">
                <span>Вітер</span>
                {weather.wind.speed} м/с
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;