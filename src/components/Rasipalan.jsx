import { rasipalangal } from "../data/rasipalan";

export default function Rasipalan() {
  return (
    <section className="rasipalan-section">
      <h2 className="section-heading">இன்றைய ராசிபலன்</h2>

      <p className="rasipalan-subtitle">
        உங்கள் ராசிக்கான இன்றைய பலன்களை இங்கே காண்போம்
      </p>

      <div className="rasipalan-grid">
        {rasipalangal.map((rasi) => (
          <div key={rasi.id} className="rasi-card">
            <div className="rasi-header">
              {/* Image */}
              <div className="rasi-image-box">
                <img
                  src={rasi.image}
                  alt={rasi.rasi}
                  className="rasi-image"
                />
              </div>

              {/* Name */}
              <div className="rasi-name-block">
                <h3 className="rasi-name">{rasi.rasi}</h3>
                <span className="rasi-english">{rasi.englishName}</span>
              </div>
            </div>

            <p className="rasi-prediction">{rasi.prediction}</p>

            <div className="rasi-details">
              <div className="rasi-detail">
                <span className="rasi-detail-label">அதிர்ஷ்ட எண்</span>
                <span className="rasi-detail-value">
                  {rasi.luckyNumber}
                </span>
              </div>

              <div className="rasi-detail">
                <span className="rasi-detail-label">அதிர்ஷ்ட நிறம்</span>
                <span className="rasi-detail-value">
                  {rasi.luckyColor}
                </span>
              </div>

              <div className="rasi-detail">
                <span className="rasi-detail-label">அதிர்ஷ்ட திசை</span>
                <span className="rasi-detail-value">
                  {rasi.luckyDirection}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}