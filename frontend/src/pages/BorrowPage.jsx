import { useState } from 'react';

function BorrowPage() {
  const [formData, setFormData] = useState({
    memberName: '',
    bookTitle: '',
    borrowDate: '',
    returnDate: '',
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  }

  return (
    <section className="page">
      <p className="eyebrow">Borrowing</p>
      <h1>Borrow a book</h1>
      <p className="intro">Enter the borrowing details below.</p>
      <form className="borrow-form" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="memberName">Member name</label>
        <input id="memberName" name="memberName" onChange={handleChange} value={formData.memberName} />
        <label htmlFor="bookTitle">Book title</label>
        <input id="bookTitle" name="bookTitle" onChange={handleChange} value={formData.bookTitle} />
        <label htmlFor="borrowDate">Borrow date</label>
        <input id="borrowDate" name="borrowDate" onChange={handleChange} type="date" value={formData.borrowDate} />
        <label htmlFor="returnDate">Return date</label>
        <input id="returnDate" name="returnDate" onChange={handleChange} type="date" value={formData.returnDate} />
        <button className="primary-button" type="submit">Continue</button>
      </form>
      {(formData.memberName || formData.bookTitle) && (
        <p className="form-preview">
          {formData.memberName || 'This member'} is borrowing {formData.bookTitle || 'a selected book'}.
        </p>
      )}
    </section>
  );
}

export default BorrowPage;
