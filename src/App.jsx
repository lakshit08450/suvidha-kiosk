import { useState } from "react";
import Home from "./pages/Home";
import Departments from "./pages/Departments";
import ReportForm from "./pages/ReportForm";
import Confirmation from "./pages/Confirmation";
import Track from "./pages/Track";

function App() {
  const [page, setPage] = useState("home");
  const [selectedDept, setSelectedDept] = useState("");
  const [complaints, setComplaints] = useState([]);
  const [currentId, setCurrentId] = useState("");
  const [complaintCounter, setComplaintCounter] = useState(1);
  const [language, setLanguage] = useState("en");

  const translations = {
    en: {
      homeTitle: "Smart Civic Support System",
      report: "Report an Issue",
      track: "Track Complaint",
      submit: "Submit Complaint",
      back: "Back",
      name: "Full Name",
      phone: "Phone Number",
      address: "Address",
      area: "Enter Area",
      selectDept: "Select Department",
      complaintSuccess: "Complaint Submitted Successfully",
      enterId: "Enter Complaint ID",
      search: "Search",
      notFound: "Complaint ID not found.",

      // 🔥 Department translations
      gas: "Gas",
      electricity: "Electricity",
      water: "Water Supply",
      waste: "Solid Waste Management",
      sewage: "Sewage / Drainage",
      road: "Road Maintenance",
      lighting: "Street Lighting",
      
      saveId: "Please save this ID to track your complaint.",
      goHome: "Go to Home",

      status: "Status",
pending: "Pending",
    },

    hi: {
      homeTitle: "स्मार्ट नागरिक सहायता प्रणाली",
      report: "समस्या दर्ज करें",
      track: "शिकायत ट्रैक करें",
      submit: "शिकायत जमा करें",
      back: "वापस",
      name: "पूरा नाम",
      phone: "फोन नंबर",
      address: "पता",
      area: "क्षेत्र दर्ज करें",
      selectDept: "विभाग चुनें",
      complaintSuccess: "शिकायत सफलतापूर्वक दर्ज की गई",
      enterId: "शिकायत आईडी दर्ज करें",
      search: "खोजें",
      notFound: "शिकायत आईडी नहीं मिली।",

      gas: "गैस",
      electricity: "बिजली",
      water: "जल आपूर्ति",
      waste: "ठोस कचरा प्रबंधन",
      sewage: "सीवेज / नाली",
      road: "सड़क रखरखाव",
      lighting: "स्ट्रीट लाइट",

      errorRequired: "सभी फ़ील्ड आवश्यक हैं।",
      errorPhone: "फोन नंबर 10 अंकों का होना चाहिए।",

      saveId: "कृपया अपनी शिकायत ट्रैक करने के लिए इस आईडी को सुरक्षित रखें।",
      goHome: "होम पर जाएं",

      status: "स्थिति",
pending: "लंबित",
    },

    as: {
      homeTitle: "স্মাৰ্ট নাগৰিক সহায় ব্যৱস্থা",
      report: "সমস্যা জনাওক",
      track: "অভিযোগ অনুসৰণ কৰক",
      submit: "অভিযোগ জমা কৰক",
      back: "পিছলৈ",
      name: "সম্পূৰ্ণ নাম",
      phone: "ফোন নম্বৰ",
      address: "ঠিকনা",
      area: "এলেকা লিখক",
      selectDept: "বিভাগ বাছক",
      complaintSuccess: "অভিযোগ সফলতাৰে জমা হ'ল",
      enterId: "অভিযোগ আইডি লিখক",
      search: "সন্ধান কৰক",
      notFound: "অভিযোগ আইডি পোৱা নগ'ল।",

      gas: "গেছ",
      electricity: "বিদ্যুৎ",
      water: "পানী যোগান",
      waste: "ঠোস আৱৰ্জনা ব্যৱস্থাপনা",
      sewage: "নিকাশী",
      road: "পথ ৰক্ষণাবেক্ষণ",
      lighting: "ষ্ট্ৰিট লাইট",

      errorRequired: "সকলো তথ্য পূৰণ কৰা প্ৰয়োজন।",
      errorPhone: "ফোন নম্বৰ ১০ ডিজিটৰ হব লাগিব।",

      saveId: "অনুগ্ৰহ কৰি আপোনাৰ অভিযোগ অনুসৰণ কৰিবলৈ এই আইডি সংৰক্ষণ কৰক।",
      goHome: "ঘৰলৈ যাওক",

      status: "স্থিতি",
pending: "বাকী আছে",
    }
  };

  return (
    <>
      {page === "home" && (
        <Home
          setPage={setPage}
          language={language}
          setLanguage={setLanguage}
          t={translations[language]}
        />
      )}

      {page === "departments" && (
        <Departments
          setPage={setPage}
          setSelectedDept={setSelectedDept}
          t={translations[language]}
        />
      )}

      {page === "form" && (
        <ReportForm
          department={selectedDept}
          setPage={setPage}
          setComplaints={setComplaints}
          setCurrentId={setCurrentId}
          complaintCounter={complaintCounter}
          setComplaintCounter={setComplaintCounter}
          t={translations[language]}
        />
      )}

      {page === "confirmation" && (
        <Confirmation
          complaintId={currentId}
          setPage={setPage}
          t={translations[language]}
        />
      )}

      {page === "track" && (
        <Track
          complaints={complaints}
          setPage={setPage}
          t={translations[language]}
        />
      )}
    </>
  );
}

export default App;