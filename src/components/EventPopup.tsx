import React, { useEffect, useState, useRef } from "react";
import "../styles/EventPopup.css";
import {
  FaArrowRight,
  FaCalendar,
  FaMapMarkerAlt,
  FaLaptop,
  FaSeedling,
} from "react-icons/fa";
// Save the Seed Boot Camp 2027 poster in src/assets with this name
// (or change the file name here to match yours).
import bootCampPoster from "../assets/2027_cohort.png";

const REGISTER_URL = "https://register.seedfoodculturetourism.org/";
// Change this to the page on your site that describes the Seed School.
const LEARN_MORE_URL = "https://seedsaverskenya.org/seedschool";

const COHORTS = [
  { key: "april", label: "April (Physical)", dates: "19th – 30th April 2027", virtual: false },
  { key: "june", label: "June (Virtual)", dates: "7th – 11th June 2027", virtual: true },
  { key: "september", label: "September (Physical)", dates: "20th Sep – 1st Oct 2027", virtual: false },
];

const EventPopup: React.FC = () => {
  const [show, setShow] = useState(false);
  const popupRef = useRef<HTMLDivElement>(null);
  const startY = useRef<number>(0);
  const currentY = useRef<number>(0);
  const isDragging = useRef<boolean>(false);

  useEffect(() => {
    setShow(true);

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShow(false);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    startY.current = e.touches[0].clientY;
    currentY.current = e.touches[0].clientY;
    isDragging.current = true;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    currentY.current = e.touches[0].clientY;

    if (popupRef.current) {
      const deltaY = currentY.current - startY.current;
      if (deltaY > 0) {
        popupRef.current.style.transform = `translateY(${deltaY}px)`;
      }
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging.current) return;
    isDragging.current = false;

    const deltaY = currentY.current - startY.current;

    if (deltaY > 100) {
      setShow(false);
    } else {
      if (popupRef.current) {
        popupRef.current.style.transform = "";
      }
    }
  };

  if (!show) return null;

  return (
    <div
      className="event-popup-overlay"
      onClick={() => setShow(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-title"
    >
      <div
        className="event-popup-card"
        ref={popupRef}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <button
          className="event-popup-close"
          onClick={() => setShow(false)}
          aria-label="Close popup"
        >
          ✕
        </button>

        <div className="event-popup-content">
          <span className="event-popup-badge">
            <FaSeedling /> Registration Open
          </span>

          <h2 id="popup-title">Seed Boot Camp 2027</h2>

          <p className="event-popup-subtitle">
            Learn how to protect, save and share our seeds. Three cohorts to
            choose from.
          </p>

          <div className="event-popup-highlights">
            {COHORTS.map((c) => (
              <div className="highlight-item" key={c.key}>
                {c.virtual ? (
                  <FaLaptop className="highlight-icon" />
                ) : (
                  <FaCalendar className="highlight-icon" />
                )}
                <span>
                  <strong>{c.label}:</strong> {c.dates}
                </span>
              </div>
            ))}
            <div className="highlight-item">
              <FaMapMarkerAlt className="highlight-icon" />
              <span>Gilgil, Kenya (physical cohorts) · USD 1,000</span>
            </div>
          </div>

          <div className="event-popup-actions">
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="event-popup-cta primary"
            >
              Register Now <FaArrowRight />
            </a>
            <a
              href={LEARN_MORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="event-popup-cta secondary"
            >
              Learn More <FaArrowRight />
            </a>
          </div>
        </div>

        <div className="event-popup-poster">
          <img src={bootCampPoster} alt="Seed Boot Camp 2027" />
        </div>
      </div>
    </div>
  );
};

export default EventPopup;