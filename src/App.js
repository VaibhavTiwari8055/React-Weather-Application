import { useEffect, useState } from 'react';
import { getWeatherData } from './api/services/WeatherApi';
import './App.css';
import SearchBar from './components/Input/SearchBar';
import Loader from './Loader/Loader';
import WeatherDisplay from './components/Input/WeatherDisplay';

function App() {

  const [searchTerm, setSearchTerm] = useState('delhi')
  const [weatherData, setweatherData] = useState({})
  const [loader, setloader] = useState(false)


  console.log('weatherData', weatherData)
  const handleSearch = (e) => {
    setSearchTerm(e.target.value)

  }

  const getWeather = async () => {
    try {
      if (searchTerm) {
        setloader(true)
        const data = await getWeatherData(searchTerm)
        setweatherData(data)
        setloader(false)

      } else {
        alert("Enter City first")
      }
    } catch (error) {
    }

  }

  useEffect(() => {
    getWeather()
  }, [])

  return (

    <>
      {
        loader && <Loader />
      }
      <div className="relative h-screen w-full">
        <img src="https://images.unsplash.com/photo-1494783367193-149034c05e8f" alt="Background Image" className="absolute inset-0 w-full h-full object-cover filter blur-sm" />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-10">
          <SearchBar onClick={getWeather} value={searchTerm} handleSearch={handleSearch} />
          <WeatherDisplay data={weatherData} />
        </div>
      </div>
    </>
  );
}

export default App;
