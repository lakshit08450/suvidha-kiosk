import bg from "../assets/background.jpg";
import emblem from "../assets/emblem.webp";
import "../index.css";

function Home({ setPage, language, setLanguage, t }) {
  return (
    <div
      className="home-container"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="overlay"></div>

      <img src={emblem} alt="Govt of Assam" className="emblem" />

      {/* Language Selector */}
      <div className="language-bar">
        <button
          className={language === "en" ? "lang-btn active" : "lang-btn"}
          onClick={() => setLanguage("en")}
        >
          English
        </button>

        <button
          className={language === "hi" ? "lang-btn active" : "lang-btn"}
          onClick={() => setLanguage("hi")}
        >
          हिंदी
        </button>

        <button
          className={language === "as" ? "lang-btn active" : "lang-btn"}
          onClick={() => setLanguage("as")}
        >
          অসমীয়া
        </button>
      </div>

      <div className="content">
        <h1 className="title">{t.homeTitle}</h1>

        <p className="subtitle">
          {t.report} & {t.track}
        </p>

        <button
          className="btn primary"
          onClick={() => setPage("departments")}
        >
          {t.report}
        </button>

        <button
          className="btn success"
          onClick={() => setPage("track")}
        >
          {t.track}
        </button>
      </div>
    </div>
  );
}

export default Home;