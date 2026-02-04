import { useNavigate, useLocation } from 'react-router-dom';
import type { CityData } from '../types';
import '../styles/Detail.css';

export function Detail() {
  const navigate = useNavigate();
  const location = useLocation();
  const cityData = location.state?.cityData as CityData;

  if (!cityData) {
    return (
      <div className="detail-container">
        <div className="error">לא נמצאו נתונים לעיר זו</div>
        <button onClick={() => navigate('/')} className="back-btn">
          ← חזור לעמוד הבית
        </button>
      </div>
    );
  }

  const date = new Date(cityData.datetime);
  const formattedDate = date.toLocaleDateString('he-IL', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const fullTime = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });

  return (
    <div className="detail-container">
      <header className="detail-header">
        <button onClick={() => navigate('/')} className="back-btn">
          ← חזור
        </button>
        <div className="header-title">
          <h1>{cityData.city}</h1>
          <span className="detail-day-night">{cityData.dayNightEmoji}</span>
        </div>
      </header>

      <div className="detail-content">
        <div className="detail-card">
          <h2>מידע מפורט</h2>
          
          <div className="info-group">
            <label>שעה מקומית:</label>
            <p className="info-value time-display">{fullTime}</p>
          </div>

          <div className="info-group">
            <label>תאריך:</label>
            <p className="info-value">{formattedDate}</p>
          </div>

          <div className="info-group">
            <label>אזור זמן:</label>
            <p className="info-value">{cityData.timezone}</p>
          </div>

          <div className="info-group">
            <label>הפרש מ-UTC:</label>
            <p className="info-value">{cityData.utcOffset}</p>
          </div>

          <div className="info-group">
            <label>יום בשבוע:</label>
            <p className="info-value">
              {['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'][cityData.dayOfWeek] || 'לא ידוע'}
            </p>
          </div>

          <div className="info-group">
            <label>זמן UTC מלא:</label>
            <p className="info-value mono">{cityData.datetime}</p>
          </div>
        </div>
      </div>

      <button onClick={() => navigate('/')} className="home-btn">
        חזור לעמוד הבית
      </button>
    </div>
  );
}
