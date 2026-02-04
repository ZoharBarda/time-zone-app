import { useNavigate } from 'react-router-dom';
import '../styles/About.css';

export function About() {
  const navigate = useNavigate();

  return (
    <div className="about-container">
      <header className="about-header">
        <button onClick={() => navigate('/')} className="back-btn">
          ← חזור לעמוד הבית
        </button>
        <h1>אודות האפליקציה</h1>
      </header>

      <div className="about-content">
        <section className="about-section">
          <h2>🌐 שעון עולמי</h2>
          <p>
            אפליקציה זו מאפשרת לך להציג את השעה המקומית והנוכחית של 10 ערים עיקריות ברחבי העולם.
          </p>
        </section>

        <section className="about-section">
          <h2>📋 תכונות</h2>
          <ul>
            <li>עמוד בית עם גריד של 10 ערים</li>
            <li>הצגת שעה מקומית, אזור זמן והפרש מ-UTC</li>
            <li>עמוד פרטים מפורט לכל עיר</li>
            <li>הצגת תאריך מלא ויום בשבוע</li>
            <li>ממשק משתמש נקי ופשוט</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>📊 מקור הנתונים</h2>
          <p>
            האפליקציה משתמשת ב-API חופשי ופתוח בשם{' '}
            <a href="https://worldtimeapi.org" target="_blank" rel="noopener noreferrer">
              WorldTimeAPI
            </a>
            {' '}להשגת נתוני זמן וכל אזורי הזמן בעולם.
          </p>
        </section>

        <section className="about-section">
          <h2>💻 טכנולוגיות</h2>
          <ul>
            <li><strong>React 19</strong> - לבנייה של ממשק משתמש</li>
            <li><strong>TypeScript</strong> - לבטיחות סוגים</li>
            <li><strong>React Router</strong> - לניווט בין העמודים</li>
            <li><strong>Vite</strong> - לבנייה מהירה</li>
            <li><strong>CSS</strong> - לעיצוב פשוט ונקי</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>🎯 כיצד להשתמש</h2>
          <ol>
            <li>בעמוד הבית ראה את רשימת 10 הערים</li>
            <li>לחץ על "פרטים נוספים" כדי לראות מידע מפורט יותר על העיר</li>
            <li>בעמוד הפרטים תוכל לראות שעה מדויקת, תאריך וגם אזור זמן מלא</li>
            <li>חזור לעמוד הבית בלחיצה על הכפתור</li>
          </ol>
        </section>

        <footer className="about-footer">
          <p>© 2026 - שעון עולמי | אפליקציה בנויה ב-React ו-TypeScript</p>
        </footer>
      </div>

      <button onClick={() => navigate('/')} className="home-btn">
        חזור לעמוד הבית
      </button>
    </div>
  );
}
