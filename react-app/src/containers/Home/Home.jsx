import Hero from '../../components/Hero/Hero';
import Tile from '../../components/Tile/Tile';
import './Home.css';

const tiles = [
  {
    icon: '+',
    title: 'Search doctor',
    text: 'Choose your doctor from dozens of specialists and trusted hospitals.',
  },
  {
    icon: '24',
    title: 'Emergency care',
    text: 'Get urgent online care for yourself and your family at any time.',
  },
  {
    icon: '%',
    title: 'Fair prices',
    text: 'The price of every consultation is known before you book it.',
  },
];

function Home() {
  return (
    <>
      <Hero />
      <section className="home container">
        <ul className="home__tiles">
          {tiles.map((tile) => (
            <Tile key={tile.title} {...tile} />
          ))}
        </ul>
        <button className="home__button" type="button">View more</button>
      </section>
    </>
  );
}

export default Home;
