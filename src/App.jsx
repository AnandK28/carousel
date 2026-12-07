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
