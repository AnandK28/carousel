# Ex05 Image Carousel
## Date: 07-12-2026
## Name : Anand K
## Reg No : 212224040022

## AIM
To create a minimalistic, responsive Image Carousel using React hooks (`useState`, `useEffect`, and `useCallback`).

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel (`public/slides/`).

Output: A component displaying the images with navigation controls (next/previous buttons, dot indicators, and play/pause toggle).

### Step 2 State Management:
Use a state variable (`currentIndex`) to track the index of the current image displayed, initialized to `0`.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment `currentIndex` with modulo wrap-around:
```js
(prev + 1) % IMAGES.length
```

Previous Image: When the "Previous" button is clicked, decrement `currentIndex` with modulo wrap-around:
```js
(prev - 1 + IMAGES.length) % IMAGES.length
```

### Step 4 Displaying the Image:
The `currentIndex` determines which image and caption are displayed from the `IMAGES` list.

### Step 5 Auto-Rotation:
Use `useEffect` with `setInterval` to automatically advance the slide every 3 seconds, and clean up the interval using `clearInterval` when the component unmounts or playback is paused.

## PROGRAM

### `src/App.jsx`
```jsx
import Carousel from './Carousel';

export default function App() {
  return (
    <div className="app-shell">
      <div>
        <header className="app-header">
          <p className="app-eyebrow">Ex.05 · React Hooks</p>
          <h1 className="app-title">Image Carousel</h1>
        </header>

        <main>
          <Carousel />
        </main>
      </div>

      <footer className="app-footer">Anand K 212224040022</footer>
    </div>
  );
}
```

### `src/Carousel.jsx`
```jsx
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
```

### `src/Carousel.css`
```css
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 1rem 1.5rem;
}

.app-header {
  text-align: center;
  margin-bottom: 1.5rem;
}

.app-eyebrow {
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #6b706b;
  margin-bottom: 0.25rem;
}

.app-title {
  font-size: 1.35rem;
  font-weight: 500;
  color: #2c2e2c;
}

.carousel-card {
  width: 100%;
  max-width: 640px;
  background-color: #faf9f6;
  border: 1px solid #e2e0d8;
  border-radius: 16px;
  padding: 1.25rem;
  box-shadow: 0 8px 24px rgba(44, 46, 44, 0.04);
}

.carousel-viewport {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #e2e0d8;
  background-color: #f0eee6;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.carousel-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid #e2e0d8;
  background-color: rgba(250, 249, 246, 0.9);
  color: #2c2e2c;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease;
}

.carousel-nav:hover {
  background-color: #ffffff;
}

.carousel-nav--prev {
  left: 0.75rem;
}

.carousel-nav--next {
  right: 0.75rem;
}

.carousel-controls {
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.carousel-caption {
  font-size: 0.9rem;
  color: #4a4d4a;
}

.carousel-dots {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.carousel-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: none;
  background-color: #d3d0c7;
  cursor: pointer;
  padding: 0;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.carousel-dot--active {
  background-color: #5c6f68;
  transform: scale(1.25);
}

.carousel-toggle {
  border: 1px solid #e2e0d8;
  background-color: #ebe9e1;
  color: #2c2e2c;
  font-size: 0.8rem;
  padding: 0.35rem 0.75rem;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.carousel-toggle:hover {
  background-color: #e0ddd3;
}

.app-footer {
  margin-top: 2rem;
  font-size: 0.85rem;
  color: #6b706b;
  letter-spacing: 0.02em;
  text-align: center;
}
```

## OUTPUT 
![alt text](image.png)

## RESULT
The program for creating an Image Carousel using React hooks is executed successfully.
