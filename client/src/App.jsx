import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <a href="/" className="logo">
          📚 PLP Library
        </a>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>Power Learn Project · #1MillionDevs4Africa</p>
      </footer>
    </div>
  );
}

export default App;
