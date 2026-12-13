import './Footer.css';

const socials = ['Fb', 'Tw', 'In', 'G+'];

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__about">
          <h4 className="footer__title">Branding stuff</h4>
          <p className="footer__text">
            Trafalgar provides progressive and affordable healthcare, accessible online for everyone.
          </p>
        </div>
        <span className="footer__logo">Trafalgar</span>
        <ul className="footer__socials">
          {socials.map((social) => (
            <li className="footer__social" key={social}>{social}</li>
          ))}
        </ul>
      </div>
      <p className="footer__copyright">2026 IoT &copy; Copyright all rights reserved</p>
    </footer>
  );
}

export default Footer;
