import Navigation from '../Navigation/Navigation';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="header__logo" href="/">
          <span className="header__logo-mark">T</span>
          Trafalgar
        </a>
        <Navigation />
      </div>
    </header>
  );
}

export default Header;
