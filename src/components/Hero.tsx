import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import heroImage from "../assets/hero_1.webp";
import heroImage2 from "../assets/seed_pic.webp";
import heroImage3 from "../assets/Spectacular.webp";

import "../styles/hero.css";

/* ----------------------------------------------------------------------------
   Slide data
   - Each slide has its own title, highlight (typed), description and CTA label.
   - `image` is the background image for that slide. Right now all three slides
     reuse the same imported heroImage; swap in extra imports
     (e.g. import heroImage2 from "../assets/hero_2.webp") if you want a
     different photo per slide.
---------------------------------------------------------------------------- */
type Slide = {
  title: string;
  highlight: string;
  description: string; // may contain <strong>...</strong>
  cta: string;
  image: string;
};

const slides: Slide[] = [
  {
    title: "The Biggest Community Seed Bank Network",
    highlight: "in Africa",
    description:
      'Preserving biodiversity through community seed sharing for a <strong>sustainable</strong> tomorrow.',
    cta: "Join our movement",
    image: heroImage2,
  },
  {
    title: "Protect Our Heritage",
    highlight: "Ancient Seeds, Modern Solutions",
    description:
      'Safeguarding <strong>traditional</strong> crop varieties that hold the key to our food security.',
    cta: "Discover how",
    image: heroImage3,
  },
  {
    title: "Grow With Us",
    highlight: "My Seeds. My Food. My Future.",
    description:
      'Building a network of <strong>seed guardians</strong> to combat climate change one seed at a time.',
    cta: "Get involved",
    image: heroImage,
  },
];

const SLIDE_DURATION = 7000; // ms between slides

const Hero = () => {
  // `currentSlide` drives the background image + CTA label (swap immediately).
  // `displayedSlide` drives the title + description (swaps after fade-out).
  const [currentSlide, setCurrentSlide] = useState(0);
  const [displayedSlide, setDisplayedSlide] = useState(0);

  const [typedText, setTypedText] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);

  const [titleOpacity, setTitleOpacity] = useState(1);
  const [descOpacity, setDescOpacity] = useState(1);

  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ---------- Typewriter ---------- */
  const typeText = (text: string) => {
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    setCursorVisible(true);
    let i = 0;
    setTypedText("");

    const type = () => {
      if (i <= text.length) {
        setTypedText(text.slice(0, i));
        i += 1;
        typingTimeoutRef.current = setTimeout(type, 60);
      } else {
        setCursorVisible(false);
      }
    };

    type();
  };

  /* ---------- Initial typewriter on mount ---------- */
  useEffect(() => {
    typeText(slides[0].highlight);
    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- Auto slideshow ---------- */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(interval);
  }, []);

  /* ---------- Cross-fade title + description on slide change ---------- */
  useEffect(() => {
    if (currentSlide === displayedSlide) return;

    const slide = slides[currentSlide];

    // 1. Fade out current title + description.
    setTitleOpacity(0);
    setDescOpacity(0);

    // 2. After the fade-out, swap text and fade back in.
    const fadeTimer = setTimeout(() => {
      setDisplayedSlide(currentSlide);
      setTitleOpacity(1);
      setDescOpacity(1);
    }, 300);

    // 3. Start the typewriter for the new highlight (small delay, like ref).
    const typeTimer = setTimeout(() => {
      typeText(slide.highlight);
    }, 200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(typeTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlide]);

  const textSlide = slides[displayedSlide]; // title + description source
  const ctaSlide = slides[currentSlide];    // CTA label source

  return (
    <div className="hero-wrapper">
      <section className="hero">
        {/* ---------- Background slides ---------- */}
        <div className="hero-slides">
          {slides.map((s, i) => (
            <div
              key={i}
              className={`hero-slide${i === currentSlide ? " active" : ""}`}
              style={{ backgroundImage: `url(${s.image})` }}
            >
              <div className="hero-slide-overlay" />
            </div>
          ))}
        </div>

        {/* ---------- Content ---------- */}
        <div className="hero-content">
          <h1
            className="hero-main-title"
            style={{ opacity: titleOpacity }}
          >
            {textSlide.title}
          </h1>

          <div className="hero-highlight-container">
            <span className="hero-highlight-text">
              <span>{typedText}</span>
              <span
                className={`hero-typing-cursor${cursorVisible ? " visible" : ""}`}
              >
                |
              </span>
            </span>
          </div>

          <p
            className="hero-description"
            style={{ opacity: descOpacity }}
            dangerouslySetInnerHTML={{ __html: textSlide.description }}
          />

          {/* ---------- CTA buttons ---------- */}
          <div className="hero-cta">
            <Link to="/about" className="hero-btn">
              Learn More
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>

            <Link to="/contact" className="hero-btn">
              {ctaSlide.cta}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;