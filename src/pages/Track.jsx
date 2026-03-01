import { useState } from "react";
import bg from "../assets/background.jpg";
import emblem from "../assets/emblem.webp";
import "../index.css";

function Track({ complaints, setPage, t }) {

  const [searchId, setSearchId] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = () => {
    const found = complaints.find(
      (c) => c.id === Number(searchId)
    );

    if (found) {
      setResult(found);
      setError("");
    } else {
      setResult(null);
      setError(t.notFound);
    }
  };

  return (
    <div
      className="home-container"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="overlay"></div>
      <img src={emblem} alt="Govt" className="emblem" />

      <div className="content form-container">
        <h1 className="title">{t.track}</h1>

        <div className="form-box">
          <input
            type="number"
            className="form-input"
            placeholder={t.enterId}
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
          />

          <button
            className="btn primary submit-btn"
            onClick={handleSearch}
          >
            {t.search}
          </button>

          {error && <p className="error-text">{error}</p>}

          {result && (
            <div className="confirmation-box">
              <p><strong>ID:</strong> {result.id}</p>
              <p><strong>{t.selectDept}:</strong> {t[result.department]}</p>
              <p><strong>{t.status}:</strong> {t.pending}</p>
            </div>
          )}

          <button
            className="btn back-btn"
            onClick={() => setPage("home")}
          >
            {t.back}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Track;