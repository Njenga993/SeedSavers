import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import SocialLinks from './SocialLinks';
import { DONATION_LINK, EMAIL, NAV, PHONE_DISPLAY, PHONE_LINK } from '../data/site';
import logo from '../assets/opt/logo.webp';
import '../styles/navbar.css';

const Chevron = () => (
  <svg className="sn-chevron" width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  // Close everything when the page changes
  useEffect(() => {
    setMenuOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpenGroup(null);
      setMenuOpen((open) => {
        if (open) toggleRef.current?.focus();
        return false;
      });
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpenGroup(null);
    };
    // The mobile menu must not stay open (and lock scrolling) on wide screens
    const wide = window.matchMedia('(min-width: 1000px)');
    const onWide = () => wide.matches && setMenuOpen(false);

    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      wide.removeEventListener('change', onWide);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('sn-locked', menuOpen);
    return () => document.documentElement.classList.remove('sn-locked');
  }, [menuOpen]);

  return (
    <header className="sn sn-header" ref={headerRef}>
      <div className="sn-utility">
        <div className="sn-wrap sn-utility-row">
          <p>
            <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <SocialLinks />
        </div>
      </div>

      <div className="sn-bar">
        <div className="sn-wrap sn-bar-row">
          <Link to="/" className="sn-brand" aria-label="Seed Savers Network Kenya, home">
            <img src={logo} alt="" width="68" height="68" />
          </Link>

          <button
            type="button"
            ref={toggleRef}
            className="sn-toggle"
            aria-expanded={menuOpen}
            aria-controls="sn-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>

          <nav id="sn-nav" className={`sn-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main">
            <ul className="sn-nav-list">
              {NAV.map((group) => {
                if (!group.children) {
                  return (
                    <li key={group.label}>
                      <NavLink to={group.path!} className="sn-nav-link" onClick={() => setMenuOpen(false)}>
                        {group.label}
                      </NavLink>
                    </li>
                  );
                }
                const open = openGroup === group.label;
                const current = group.children.some((c) => pathname.startsWith(c.path));
                return (
                  <li
                    key={group.label}
                    className="sn-nav-group"
                    onPointerEnter={(e) => e.pointerType === 'mouse' && !menuOpen && setOpenGroup(group.label)}
                    onPointerLeave={(e) => e.pointerType === 'mouse' && !menuOpen && setOpenGroup(null)}
                  >
                    <button
                      type="button"
                      className={`sn-nav-link${current ? ' active' : ''}`}
                      aria-expanded={open}
                      onClick={(e) => {
                        // A mouse has already opened it on hover; keyboard and touch toggle it
                        if (e.detail > 0 && !menuOpen && window.matchMedia('(hover: hover)').matches) return;
                        setOpenGroup(open ? null : group.label);
                      }}
                    >
                      {group.label}
                      <Chevron />
                    </button>
                    <ul className={`sn-drop${open ? ' is-open' : ''}`}>
                      {group.children.map((child) => (
                        <li key={child.path}>
                          <NavLink
                            to={child.path}
                            onClick={() => {
                              setOpenGroup(null);
                              setMenuOpen(false);
                            }}
                          >
                            {child.label}
                            {child.note && <small>{child.note}</small>}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
            <a className="sn-btn sn-btn-gold sn-nav-donate" href={DONATION_LINK} target="_blank" rel="noopener noreferrer">
              Donate
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
