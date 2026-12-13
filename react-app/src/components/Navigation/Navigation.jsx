import './Navigation.css';

const links = [
  { title: 'Home', href: '/' },
  { title: 'Catalog', href: '/catalog' },
  { title: 'Cart', href: '/cart' },
];

function Navigation() {
  return (
    <nav className="navigation">
      <ul className="navigation__list">
        {links.map(({ title, href }) => (
          <li key={title}>
            <a
              className={`navigation__link ${href === '/' ? 'navigation__link--active' : ''}`}
              href={href}
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
