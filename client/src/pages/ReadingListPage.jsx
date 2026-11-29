import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function ReadingListPage() {
  const { books, removeBook, clearList, count } = useReadingList();

  if (count === 0) {
    return (
      <div className="state-empty">
        <p>Your reading list is empty.</p>
        <p>
          Go to the <Link to="/">catalog</Link> and add some books.
        </p>
      </div>
    );
  }

  return (
    <div className="reading-list-page">
      <div className="list-header">
        <h1>My Reading List ({count})</h1>
        <button onClick={clearList} className="btn-secondary">
          Clear all
        </button>
      </div>

      <ul className="reading-list">
        {books.map((book) => (
          <li key={book.id} className="reading-list-item">
            <div>
              <Link to={`/books/${book.id}`} className="list-title">
                {book.title}
              </Link>
              <p className="list-author">{book.author}</p>
            </div>
            <button onClick={() => removeBook(book.id)} className="btn-danger">
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ReadingListPage;
