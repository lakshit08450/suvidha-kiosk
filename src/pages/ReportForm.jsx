import { useState } from "react";
import bg from "../assets/background.jpg";
import emblem from "../assets/emblem.webp";
import "../index.css";

function ReportForm({ 
  department, 
  setPage, 
  setComplaints, 
  setCurrentId,
  complaintCounter,
  setComplaintCounter,
  t
}) {

  // ✅ Correct logic using department KEY
  const isGasOrElectric =
    department === "gas" || department === "electricity";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [area, setArea] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {

    // Validation
    if (isGasOrElectric) {
      if (!name || !phone || !address) {
        setError(t.errorRequired || "All fields are required.");
        return;
      }

      if (!/^\d{10}$/.test(phone)) {
        setError(t.errorPhone || "Phone number must be exactly 10 digits.");
        return;
      }
    } else {
      if (!area) {
        setError(t.errorRequired || "Field cannot be empty.");
        return;
      }
    }

    setError("");

    const newId = complaintCounter;

    setComplaintCounter(prev => prev + 1);

    setComplaints(prev => [
      ...prev,
      { id: newId, department }
    ]);

    setCurrentId(newId);
    setPage("confirmation");
  };

  // ✅ Get translated department label
  const deptLabel = t[department] || department;

  return (
    <div
      className="home-container"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="overlay"></div>
      <img src={emblem} alt="Govt" className="emblem" />

      <div className="content form-container">
        <h1 className="title">
          {deptLabel} {t.submit ? "" : "Complaint"}
        </h1>

        <div className="form-box">
          {isGasOrElectric ? (
            <>
              <input
                type="text"
                className="form-input"
                placeholder={t.name}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                type="text"
                className="form-input"
                placeholder={t.phone}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />

              <input
                type="text"
                className="form-input"
                placeholder={t.address}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </>
          ) : (
            <input
              type="text"
              className="form-input"
              placeholder={t.area}
              value={area}
              onChange={(e) => setArea(e.target.value)}
            />
          )}

          {error && <p className="error-text">{error}</p>}

          <button 
            className="btn primary submit-btn"
            onClick={handleSubmit}
          >
            {t.submit}
          </button>

          <button
            className="btn back-btn"
            onClick={() => setPage("departments")}
          >
            {t.back}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReportForm;