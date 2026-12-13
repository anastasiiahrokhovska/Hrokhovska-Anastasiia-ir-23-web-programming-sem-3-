import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../../redux/selectors';
import './Navigation.css';

const links = [
  { title: 'Home', to: '/' },
  { title: 'Catalog', to: '/catalog' },
  { title: 'Cart', to: '/cart' },
];

function Navigation() {
  const cartCount = useSelector(selectCartCount);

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
              {to === '/cart' && cartCount > 0 && (
                <span className="navigation__badge">{cartCount}</span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
