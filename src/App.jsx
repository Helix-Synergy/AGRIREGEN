import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import QuickLinks from "./components/ui/QuickLinks";
import ScrollToTop from "./components/ScrollToTop";
import EpmTemplate from "./components/epms/EpmTemplate";
import OratorDetails from "./components/orators/OratorsDetails";
import Venue from "./pages/Venue"

// Pages (eagerly loaded)
import Home from "./pages/Home";
import Orators from "./pages/Orators";
import EventSchedule from "./pages/EventSchedule";
import SponsorshipPackages from "./pages/SponsorshipPackages";
import AboutOralMed from "./pages/About";
import ContactForm from "./pages/Contact";
import RotatingLogos from "./pages/RotatingLogos";
import AbstractSubmission from "./pages/AbstractSubmission";
import BrochureDownload from "./pages/BrochureDownload";
import FAQPage from "./pages/FAQPage";
import ExecutiveMembers from "./pages/Executive_members";
import banner from "./assets/banner.webp"
import ChatbotWidget from "./components/Chatbot/ChatbotWidget";

const pageMetadata = {
  "/": ["Regenerative AgriTech Forum | AGRIREGEN", "Explore the Regenerative AgriTech Forum, a platform for regenerative agriculture, soil health, sustainable farming technologies and resilient food systems."],
  "/executive-panel-members/": ["Scientific & Executive Committee | AGRIREGEN", "Meet the scientific and executive committee associated with the Regenerative AgriTech Forum."],
  "/Agrigegen-orators": ["Speakers & Orators | Regenerative AgriTech Forum", "Discover speakers and invited experts featured in the Regenerative AgriTech Forum."],
  "/about-Agrigegen-conclave": ["About the Regenerative AgriTech Forum | AGRIREGEN", "Learn about the forum's focus on regenerative agriculture, agri-tech innovation, soil health and sustainable food systems."],
  "/Agrigegen-event-schedule": ["Conference Schedule | Regenerative AgriTech Forum", "Review the programme and session schedule for the Regenerative AgriTech Forum."],
  "/venue": ["Conference Venue | Regenerative AgriTech Forum", "Find venue and location information for the Regenerative AgriTech Forum."],
  "/contact": ["Contact the Organizers | Regenerative AgriTech Forum", "Contact Helix Conferences for enquiries about the Regenerative AgriTech Forum."],
  "/Agrigegen-conference-tracks/": ["Conference Topics & Tracks | AGRIREGEN", "Explore topics covering regenerative agriculture, soil health, climate-smart farming and sustainable food systems."],
  "/abstract-submission": ["Submit an Abstract | Regenerative AgriTech Forum", "Submit your research abstract for consideration in the Regenerative AgriTech Forum."],
  "/brochure-download": ["Download the Forum Brochure | AGRIREGEN", "Request the Regenerative AgriTech Forum brochure and find information about participation and presentations."],
  "/faq": ["Frequently Asked Questions | AGRIREGEN", "Find answers to common questions about the Regenerative AgriTech Forum, participation, submissions and organizers."],
  "/event_partners": ["Sponsorship & Partnership Opportunities | AGRIREGEN", "Explore sponsorship and partnership opportunities connected with the Regenerative AgriTech Forum."]
};

function PageMetadata() {
  const location = useLocation();
  useEffect(() => {
    const [title, description] = pageMetadata[location.pathname] || ["Regenerative AgriTech Forum | AGRIREGEN", "Information about the Regenerative AgriTech Forum organized by Helix Conferences."];
    const canonicalUrl = "https://agritech.helixconferences.com" + location.pathname;
    document.title = title;
    const setMeta = (selector, attribute, value) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [location.pathname]);
  return null;
}

function App() {

  useEffect(() => {
    const recordVisit = async () => {
      try {
        const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || "https://backend-code-6vqy.onrender.com";
        await fetch(`${API_BASE_URL}/api/record-visit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'omit' // use omit to avoid CORS issues if origin is not explicitly allowed, since we rely on unique_visits count anyway, or use include if needed.
        });
      } catch (err) {
        console.warn("Could not record visit:", err.message);
      }
    };
    recordVisit();
  }, []);

  const [showMiniNavbar, setShowMiniNavbar] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowMiniNavbar(window.scrollY < 90);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>

      <Router>
        <PageMetadata />
        <ScrollToTop />
        <QuickLinks />
        <Navbar showMiniNavbar={showMiniNavbar} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/executive-panel-members/" element={<ExecutiveMembers />} />
          <Route path="/Agrigegen-orators" element={<Orators />} />
          <Route path="/about-Agrigegen-conclave" element={<AboutOralMed />} />
          <Route path="/Agrigegen-event-schedule" element={<EventSchedule />} />
          <Route path="/venue" element={<Venue />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="/Agrigegen-conference-tracks/" element={<RotatingLogos />} />
          <Route path="/abstract-submission" element={<AbstractSubmission />} />
          <Route path="/brochure-download" element={<BrochureDownload />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/event_partners" element={<SponsorshipPackages />} />
          {/* <Route path="/techmatics-orators/:id" element={<OratorDetails />} /> */}
          <Route path="/executive-panel-members/:id" element={<EpmTemplate />} />
        </Routes>
        <ChatbotWidget />
        <Footer />
      </Router>
      <div
        className="home"
        style={{
          backgroundImage: `url(${banner})`,
          backgroundSize: "cover",
          backgroundPosition: "top",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Your content */}
      </div>
    </div>
  );
}

export default App;
