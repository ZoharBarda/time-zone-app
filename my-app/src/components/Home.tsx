import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CityData } from '../types';
import '../styles/Home.css';

const CITIES = [
  'New York',
  'London',
  'Tokyo',
  'Paris',
  'Sydney',
  'Dubai',
  'Singapore',
  'Hong Kong',
  'Toronto',
  'Mumbai'
];

export function Home() {
  const [cities, setCities] = useState<CityData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCitiesData();
  }, []);

  const fetchCitiesData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const results = await Promise.all(
        CITIES.map(city => fetchCityTime(city))
      );
      
      setCities(results);
    } catch (err) {
      setError('Failed to load city data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCityTime = async (cityName: string): Promise<CityData> => {
    try {
      // Timezone mapping for each city
      const timeZoneMap: { [key: string]: string } = {
        'New York': 'America/New_York',
        'London': 'Europe/London',
        'Tokyo': 'Asia/Tokyo',
        'Paris': 'Europe/Paris',
        'Sydney': 'Australia/Sydney',
        'Dubai': 'Asia/Dubai',
        'Singapore': 'Asia/Singapore',
        'Hong Kong': 'Asia/Hong_Kong',
        'Toronto': 'America/Toronto',
        'Mumbai': 'Asia/Kolkata'
      };

      const tz = timeZoneMap[cityName] || 'UTC';
      
      // Use Intl API to get current time in timezone
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });

      const parts = formatter.formatToParts(now);
      const partsObj = parts.reduce((acc: any, part) => {
        acc[part.type] = part.value;
        return acc;
      }, {});

      const datetime = new Date(`${partsObj.year}-${partsObj.month}-${partsObj.day}T${partsObj.hour}:${partsObj.minute}:${partsObj.second}`);
      
      const timeFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });

      // Get hour to determine day/night
      const hourFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        hour: '2-digit',
        hour12: false
      });
      const hourStr = hourFormatter.format(now);
      const hour = parseInt(hourStr);

      // Determine day/night: day from 6am to 6pm (6-18), night otherwise
      const dayNightEmoji = hour >= 6 && hour < 18 ? '☀️' : '🌙';

      return {
        city: cityName,
        time: timeFormatter.format(now),
        timezone: tz,
        utcOffset: new Intl.DateTimeFormat('en-US', { timeZone: tz }).resolvedOptions().timeZone,
        datetime: now.toISOString(),
        dayOfWeek: now.getDay(),
        dateInfo: now.toDateString(),
        dayNightEmoji,
        hour
      };
    } catch (err) {
      console.error(`Failed to fetch time for ${cityName}:`, err);
      return {
        city: cityName,
        time: new Date().toLocaleTimeString('en-US'),
        timezone: 'Local',
        utcOffset: 'N/A',
        datetime: new Date().toISOString(),
        dayOfWeek: new Date().getDay(),
        dateInfo: new Date().toDateString(),
        dayNightEmoji: '❓',
        hour: 0
      };
    }
  };

  const handleCityClick = (cityData: CityData) => {
    navigate(`/detail/${cityData.city}`, { state: { cityData } });
  };

  if (loading) {
    return <div className="loading">...טוען נתונים</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="home-container">
      <header className="header">
        <h1>🌍 שעון עולמי</h1>
        <p>בחר עיר להצגת מידע מפורט</p>
      </header>

      <div className="cities-grid">
        {cities.map((cityData) => (
          <div key={cityData.city} className="city-card" onClick={() => handleCityClick(cityData)}>
            <div className="city-header">
              <h2>{cityData.city}</h2>
              <span className="day-night-emoji">{cityData.dayNightEmoji}</span>
            </div>
            <div className="city-info">
              <p className="time">{cityData.time}</p>
              <p className="timezone">{cityData.timezone}</p>
              <p className="offset">{cityData.utcOffset}</p>
            </div>
            <button 
              className="details-btn"
              onClick={() => handleCityClick(cityData)}
            >
              פרטים נוספים →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
