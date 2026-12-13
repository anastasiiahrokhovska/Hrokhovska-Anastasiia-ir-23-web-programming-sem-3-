import { NavLink } from 'react-router-dom';
import './Navigation.css';

const links = [
  { title: 'Home', to: '/' },
  { title: 'Catalog', to: '/catalog' },
  { title: 'Cart', to: '/cart' },
];

function Navigation() {
  return (
    <nav className="navigation">
      <ul className="navigation__list">
        {links.map(({ title, to }) => (
          <li key={title}>
            <NavLink
              className={({ isActive }) =>
                `navigation__link ${isActive ? 'navigation__link--active' : ''}`
              }
              to={to}
              end={to === '/'}
            >
              {title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
