import { useEffect, useState } from 'react';
import BookCard from '../components/BookCard';

function BooksPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchBooks() {
      try {
        const response = await fetch('http://localhost:4000/api/v1/books');

        if (!response.ok) {
          throw new Error('Unable to load books.');
        }

        const payload = await response.json();
        const books = Array.isArray(payload) ? payload : payload.data;

        if (!Array.isArray(books)) {
          throw new Error('The books response was not in the expected format.');
        }

        if (isMounted) {
          setData(books);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.message || 'Unable to load books.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="page">
      <p className="eyebrow">Collection</p>
      <h1>Books</h1>
      {loading && <p role="status">Loading books...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && (
        <div className="book-grid">
          {data.map((book) => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>
      )}
    </section>
  );
}

export default BooksPage;
