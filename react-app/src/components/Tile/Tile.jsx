import './Tile.css';

function Tile({ icon, title, text }) {
  return (
    <li className="tile">
      <span className="tile__icon" aria-hidden="true">{icon}</span>
      <h3 className="tile__title">{title}</h3>
      <p className="tile__text">{text}</p>
    </li>
  );
}

export default Tile;
