import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section className="page home-page">
      <p className="eyebrow">Welcome to the library</p>
      <h1>Find your next great read.</h1>
      <p className="intro">
        Browse the collection, check availability, and keep track of the books you borrow.
      </p>
      <Link className="primary-button" to="/books">Browse books</Link>
    </section>
  );
}

export default HomePage;
