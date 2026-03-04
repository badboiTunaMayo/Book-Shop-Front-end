import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          'https://probable-space-barnacle-r4p9jj9wvwgp2pgpv-5000.app.github.dev/books'
        ); // Example API endpoint
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setBooks(result);
        setError(null);
      } catch (err) {
        console.error(err.message);
        setError('Failed to load books');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const bookCards = books.map((b) => (
    <div className="book-card" key={b.id || `${b.title}-${b.author}`}>
      <img
        className="book-image"
        src={b.image_url}
        alt={b.title}
        loading="lazy"
      />
      <div className="book-info">
        <h2 className="book-title">{b.title}</h2>
        <p className="book-author">by {b.author}</p>
        <p className="book-price">${b.price}</p>
      </div>
    </div>
  ));

  return (
    <div className="App">
      <header>
        <h1>Welcome to Anime Ebook</h1>
      </header>

      {isLoading && <p>Loading books...</p>}
      {error && <p className="error">{error}</p>}

      <section className="book-grid">{bookCards}</section>
    </div>
  );
}

export default App;
