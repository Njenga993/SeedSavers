import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { REGISTER_URL } from '../data/site';
import poster from '../assets/opt/bootcamp-poster.webp';
import '../styles/EventPopup.css';

const SEEN_KEY = 'ssn-bootcamp-2027';
const DELAY = 6000; // ms after the page opens

// sessionStorage can be blocked by the browser, so never rely on it
const wasSeen = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
};

const EventPopup = () => {
  const ref = useRef<HTMLDialogElement>(null);
  const [ready, setReady] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (wasSeen()) return;
    const timer = window.setTimeout(() => setReady(true), DELAY);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready || !ref.current || ref.current.open) return;
    // Don't interrupt someone who already has the menu open
    if (document.documentElement.classList.contains('sn-locked')) return;
    ref.current.showModal();
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* storage blocked */
    }
  }, [ready]);

  if (!ready || pathname.toLowerCase() === '/seedschool') return null;
  const close = () => ref.current?.close();

  return (
    <dialog ref={ref} className="sn sn-popup" aria-labelledby="popup-title" onClick={(e) => e.target === ref.current && close()}>
      <div className="sn-popup-body">
        <div className="sn-popup-text">
          <h2 id="popup-title">Seed Boot Camp 2027</h2>
          <p>Learn how to protect, save and share our seeds. Registration is open for two classes in Gilgil, Kenya.</p>
          <ul>
            <li>
              <strong>April</strong> 19 – 30 April 2027
            </li>
            <li>
              <strong>September</strong> 20 September – 1 October 2027
            </li>
            <li>
              <strong>Cost</strong> USD 1,000
            </li>
          </ul>
          <div className="sn-actions">
            <a className="sn-btn sn-btn-gold" href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
              Register
            </a>
            <Link className="sn-btn sn-btn-line" to="/SeedSchool" onClick={close}>
              Learn more
            </Link>
          </div>
        </div>
        <img src={poster} alt="Seed Boot Camp 2027 poster" width="560" height="700" />
        <button type="button" className="sn-popup-close" onClick={close}>
          Close
        </button>
      </div>
    </dialog>
  );
};

export default EventPopup;
