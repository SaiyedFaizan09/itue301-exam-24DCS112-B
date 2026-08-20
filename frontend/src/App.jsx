import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import BooksPage from './pages/BooksPage';
import BorrowPage from './pages/BorrowPage';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="site-header">
          <NavLink className="brand" to="/">Library Management</NavLink>
          <Navigation />
        </header>
        <main>
          <Routes>
            <Route element={<HomePage />} path="/" />
            <Route element={<BooksPage />} path="/books" />
            <Route element={<BorrowPage />} path="/borrow" />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
