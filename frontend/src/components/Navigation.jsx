import { NavLink } from 'react-router-dom';

const navigationItems = [
  ['/', 'Home'],
  ['/books', 'Books'],
  ['/borrow', 'Borrow a Book'],
];

function Navigation() {
  return (
    <nav aria-label="Main navigation">
      {navigationItems.map(([path, label]) => (
        <NavLink
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          end={path === '/'}
          key={path}
          to={path}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export default Navigation;