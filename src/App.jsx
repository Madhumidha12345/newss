import { useState, useMemo } from 'react';
import { articles, categories } from './data/articles';
import ArticleCard from './components/ArticleCard';
import ArticleModal from './components/ArticleModal';
import Rasipalan from './components/Rasipalan';
import './App.css';

const tamilMonths = [
  'ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்',
  'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்',
];

const tamilDays = [
  'ஞாயிற்றுக்கிழமை', 'திங்கட்கிழமை', 'செவ்வாய்க்கிழமை', 'புதன்கிழமை',
  'வியாழக்கிழமை', 'வெள்ளிக்கிழமை', 'சனிக்கிழமை',
];

function getTamilDate() {
  const now = new Date();
  const day = tamilDays[now.getDay()];
  const date = now.getDate();
  const month = tamilMonths[now.getMonth()];
  const year = now.getFullYear();
  return `${day}, ${date} ${month} ${year}`;
}

function App() {
  const [activeCategory, setActiveCategory] = useState('அனைத்தும்');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const today = getTamilDate();

  const featured = articles.filter((a) => a.featured);
  const heroArticle = featured[0];
  const secondaryFeatured = featured.slice(1);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchesCategory =
        activeCategory === 'அனைத்தும்' || a.category === activeCategory;
      const matchesSearch =
        searchQuery === '' ||
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const mostRead = articles.slice(4, 9);

  return (
  <div className="app">
    <header className="masthead">

      <div className="masthead-top">
        <span className="masthead-date">{today}</span>

        <div className="masthead-logo">
          <img
  src="/image/news.jpg"
  alt="News Today 360 Logo"
  className="site-logo"
/>
        <div className="logo-text">
            <h1 className="masthead-title">நியூஸ் டுடே 360</h1>
            <p className="masthead-tagline">
              <b>உண்மையை மட்டுமே பரப்புவோம்</b>
            </p>
          </div>
        </div>

        <div className="masthead-weather">
          <span className="weather-temp">22&deg;C</span>
          <span className="weather-label">
            <b>மயிலாடுதுறை வானிலை மையம்</b>
          </span>
        </div>
      </div>

     <nav className="masthead-nav">
  <button
    className={`nav-item ${activeCategory === 'அனைத்தும்' ? 'active' : ''}`}
    onClick={() => setActiveCategory('அனைத்தும்')}
  >
    முகப்பு
  </button>

  {categories.map((cat) => (
    <button
      key={cat}
      className={`nav-item ${activeCategory === cat ? 'active' : ''}`}
      onClick={() => setActiveCategory(cat)}
    >
      {cat}
    </button>
  ))}
</nav>
        <div className="search-bar">
          <input
            type="text"
            placeholder="செய்திகளைத் தேடவும்..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </header>

      {activeCategory === 'ஜோதிடம்' ? (
        <Rasipalan />
      ) : activeCategory === 'அனைத்தும்' && searchQuery === '' ? (
        <>
          <section className="hero-section">
            <article className="hero-main" onClick={() => setSelectedArticle(heroArticle)}>
              <img className="hero-image" src={heroArticle.image} alt={heroArticle.title} />
              <div className="hero-overlay">
                <span className="hero-category">{heroArticle.category}</span>
                <h2 className="hero-title">{heroArticle.title}</h2>
                <p className="hero-excerpt">{heroArticle.excerpt}</p>
                <div className="hero-meta">
                  <span>{heroArticle.author} எழுதியது</span>
                  <span className="meta-dot">&bull;</span>
                  <span>{heroArticle.date}</span>
                  <span className="meta-dot">&bull;</span>
                  <span>{heroArticle.readTime}</span>
                </div>
              </div>
            </article>
            <div className="hero-secondary">
              {secondaryFeatured.map((a) => (
                <ArticleCard key={a.id} article={a} onOpen={setSelectedArticle} variant="compact" />
              ))}
            </div>
          </section>

          <div className="content-layout">
            <main className="main-content">
              <h2 className="section-heading">சமீப கால செய்திகள்</h2>
              <div className="article-grid">
                {articles
                  .filter((a) => !a.featured)
                  .map((a) => (
                    <ArticleCard key={a.id} article={a} onOpen={setSelectedArticle} />
                  ))}
              </div>
            </main>
            <aside className="sidebar">
              <div className="sidebar-block">
                <h3 className="sidebar-heading">அதிகம் படிக்கப்பட்டவை</h3>
                <ol className="most-read-list">
                  {mostRead.map((a, i) => (
                    <li key={a.id} onClick={() => setSelectedArticle(a)}>
                      <span className="most-read-number">{i + 1}</span>
                      <div className="most-read-info">
                        <span className="most-read-cat">{a.category}</span>
                        <h4 className="most-read-title">{a.title}</h4>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="sidebar-block subscribe-block">
                <h3 className="sidebar-heading">சந்தா பெறுங்கள்</h3>
                <p className="subscribe-text">
                  காலை செய்தி சுருக்கம் தினமும் உங்கள் மின்னஞ்சலில் கிடைக்கட்டும்.
                </p>
                <input type="email" placeholder="உங்கள் மின்னஞ்சல்" className="subscribe-input" />
                <button className="subscribe-btn">பதிவு செய்க</button>
              </div>
            </aside>
          </div>
        </>
      ) : (
        <section className="filtered-section">
          <h2 className="section-heading">
            {searchQuery ? `"${searchQuery}" - தேடல் முடிவுகள்` : activeCategory}
          </h2>
          {filtered.length === 0 ? (
            <p className="empty-state">எந்த செய்தியும் கிடைக்கவில்லை. வேறு தேடல் அல்லது பிரிவை முயற்சிக்கவும்.</p>
          ) : (
            <div className="article-list">
              {filtered.map((a) => (
                <ArticleCard key={a.id} article={a} onOpen={setSelectedArticle} variant="list" />
              ))}
            </div>
          )}
        </section>
      )}

      <footer className="footer">
        <div className="footer-columns">
          <div className="footer-col">
            <h4 className="footer-title">நியூஸ் டுடே 360</h4>
            <p className="footer-text">
              1851 முதல் சுயாதீன பத்திரிகை. பயம் இல்லாமல், பாகுபாடு இல்லாமல் செய்தி வெளியிடுகிறோம்.
            </p>
          </div>
          <div className="footer-col">
            <h4 className="footer-title">பிரிவுகள்</h4>
            <ul className="footer-links">
              {categories.slice(0, 6).map((c) => (
                <li key={c} onClick={() => setActiveCategory(c)}>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-title">மேலும் பிரிவுகள்</h4>
            <ul className="footer-links">
              {categories.slice(6).map((c) => (
                <li key={c} onClick={() => setActiveCategory(c)}>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-title">எங்களைப் பற்றி</h4>
            <ul className="footer-links">
              <li>எங்கள் நோக்கம்</li>
              <li>ஆசிரியர் குழு</li>
              <li>வேலைவாய்ப்பு</li>
              <li>தொடர்பு</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 நியூஸ் டுடே 360. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.</p>
        </div>
      </footer>

      <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </div>
  );
}

export default App;
