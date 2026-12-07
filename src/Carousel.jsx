import { useState, useEffect, useCallback } from 'react';
import './Carousel.css';

const IMAGES = [
  { src: '/slides/slide1.svg', title: 'Sage Hills' },
  { src: '/slides/slide2.svg', title: 'Warm Dunes' },
  { src: '/slides/slide3.svg', title: 'Mist Horizon' },
  { src: '/slides/slide4.svg', title: 'Quiet Forms' },
];

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
  }, []);

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + IMAGES.length) % IMAGES.length);
  }, []);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const interval = setInterval(nextImage, 3000);
    return () => clearInterval(interval);
  }, [isPlaying, nextImage]);

  const current = IMAGES[currentIndex];

  return (
    <section className="carousel-card" aria-label="Image Carousel">
      <div className="carousel-viewport">
        <img src={current.src} alt={current.title} className="carousel-image" />

        <button
          type="button"
          className="carousel-nav carousel-nav--prev"
          onClick={prevImage}
          aria-label="Previous image"
        >
          ‹
        </button>

        <button
          type="button"
          className="carousel-nav carousel-nav--next"
          onClick={nextImage}
          aria-label="Next image"
        >
          ›
        </button>
      </div>

      <div className="carousel-controls">
        <span className="carousel-caption">
          {currentIndex + 1} / {IMAGES.length} — {current.title}
        </span>

        <div className="carousel-dots" role="tablist" aria-label="Slide selector">
          {IMAGES.map((img, index) => (
            <button
              key={img.title}
              type="button"
              className={`carousel-dot ${index === currentIndex ? 'carousel-dot--active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to ${img.title}`}
              aria-selected={index === currentIndex}
            />
          ))}
        </div>

        <button
          type="button"
          className="carousel-toggle"
          onClick={() => setIsPlaying((prev) => !prev)}
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>
      </div>
    </section>
  );
}
