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
- [src/App.jsx](src/App.jsx)
- [src/Carousel.jsx](src/Carousel.jsx)
- [src/Carousel.css](src/Carousel.css)
- [src/index.css](src/index.css)

## RESULT
The program for creating an Image Carousel using React hooks is executed successfully.
