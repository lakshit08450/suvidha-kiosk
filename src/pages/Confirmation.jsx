import bg from "../assets/background.jpg";
import emblem from "../assets/emblem.webp";
import "../index.css";

function Confirmation({ complaintId, setPage, t }) {
  return (
    <div
      className="home-container"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="overlay"></div>
      <img src={emblem} alt="Govt" className="emblem" />

      <div className="content">
        <h1 className="title">{t.complaintSuccess}</h1>

        <div className="confirmation-box">
          <p>{t.complaintSuccess}</p>
          <p>{t.enterId}:</p>
          <h2 className="complaint-id">{complaintId}</h2>
          <p>{t.saveId}</p>
        </div>

        <button
          className="btn primary"
          onClick={() => setPage("home")}
        >
          {t.goHome}
        </button>
      </div>
    </div>
  );
}

export default Confirmation;