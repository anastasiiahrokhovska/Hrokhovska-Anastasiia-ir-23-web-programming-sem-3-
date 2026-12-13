import { Link } from 'react-router-dom';
import Navigation from '../Navigation/Navigation';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link className="header__logo" to="/">
          <span className="header__logo-mark">T</span>
          Trafalgar
        </Link>
        <Navigation />
      </div>
    </header>
  );
}

export default Header;
