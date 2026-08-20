function BookCard({ title, author, category, available }) {
  return (
    <article className="book-card">
      <div>
        <p className="book-category">{category}</p>
        <h3>{title}</h3>
        <p>by {author}</p>
      </div>
      <p className={available ? 'availability available' : 'availability unavailable'}>
        {available ? 'Available' : 'Not Available'}
      </p>
    </article>
  );
}

export default BookCard;
