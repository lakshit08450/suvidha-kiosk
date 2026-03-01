import bg from "../assets/background.jpg";
import emblem from "../assets/emblem.webp";
import "../index.css";

function Departments({ setPage, setSelectedDept, t }) {

  const departments = [
    { key: "gas", label: t.gas },
    { key: "electricity", label: t.electricity },
    { key: "water", label: t.water },
    { key: "waste", label: t.waste },
    { key: "sewage", label: t.sewage },
    { key: "road", label: t.road },
    { key: "lighting", label: t.lighting }
  ];

  return (
    <div
      className="home-container"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="overlay"></div>
      <img src={emblem} alt="Govt of Assam" className="emblem" />

      <div className="content">
        <h1 className="title">{t.selectDept}</h1>

        <div className="dept-grid">
          {departments.map((dept, index) => (
            <button
              key={dept.key}
              className={`btn dept-btn color-${index}`}
              onClick={() => {
                setSelectedDept(dept.key); // ✅ store internal key
                setPage("form");
              }}
            >
              {dept.label}
            </button>
          ))}
        </div>

        <button
          className="btn back-btn"
          onClick={() => setPage("home")}
        >
          {t.back}
        </button>
      </div>
    </div>
  );
}

export default Departments;
